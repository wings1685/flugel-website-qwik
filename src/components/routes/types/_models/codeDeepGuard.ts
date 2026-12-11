export const codes = {
	types: `export type DeepGuard<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepGuard<T[K]>
  : T[K];
};`,
	glass: `export default component$((props: DeepGuard<Props>) => {
  ...
});`
} as const;
