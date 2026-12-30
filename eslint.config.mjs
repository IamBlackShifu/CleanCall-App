import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/.playwright/**', '**/dist/**', '**/.next/**', '**/.expo/**', '**/node_modules/**', '**/coverage/**', '**/*.tsbuildinfo'] },
  ...tseslint.configs.recommended,
);
