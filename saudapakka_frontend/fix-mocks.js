const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/app/dashboard/multi-list/tests');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.test.tsx') && f !== 'auth.test.tsx');

for (const file of files) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    content = content.replace(
        /jest\.mock\('@\/hooks\/use-auth', \(\) => \(\{\s*useAuth: \(\) => \(\{\s*user: (\{[^}]+\}),/m,
        `jest.mock('@/hooks/use-auth', () => {
  const mockUser = $1;
  return {
    useAuth: () => ({ 
      user: mockUser,`
    );

    content = content.replace(
        /checkUser: jest\.fn\(\),\s*isRefreshing: false\s*\}\)\s*\}\)\)/,
        `checkUser: jest.fn(),
      isRefreshing: false
    })
  }
})`
    );

    fs.writeFileSync(filePath, content, 'utf8');
}
