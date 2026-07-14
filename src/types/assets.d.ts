// Allow side-effect and module imports of CSS (used by Expo Router on web).
declare module '*.css';
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
