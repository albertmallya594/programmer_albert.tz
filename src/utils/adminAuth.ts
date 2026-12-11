export const ADMIN_CREDENTIALS = {
  email: 'admin@programmeralbert.com',
  password: 'Admin@2024!Secure',
  name: 'Administrator'
};

export function verifyAdminLogin(email: string, password: string): boolean {
  return email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
}

export function setAdminSession(user: any): void {
  const token = btoa(JSON.stringify({ ...user, timestamp: Date.now() }));
  localStorage.setItem('adminToken', token);
  localStorage.setItem('adminUser', JSON.stringify(user));
}

export function getAdminSession() {
  const token = localStorage.getItem('adminToken');
  const user = localStorage.getItem('adminUser');
  return { token, user: user ? JSON.parse(user) : null };
}

export function clearAdminSession(): void {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
}

export function isAdminAuthenticated(): boolean {
  const { token } = getAdminSession();
  return !!token;
}
