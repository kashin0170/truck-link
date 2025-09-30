import { verify } from '../utils/jwt.js';

export function authenticate(req, res, next) {
  const header = req.headers.authorization;
  
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing or invalid Authorization header' });
  }

  try {
    const token = header.split(' ')[1];
    const payload = verify(token);
    req.user = payload; // attach decoded token payload to request  // JwtPayload = { id: bigint; role: string }
    return next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role || !roles.includes(role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
}
