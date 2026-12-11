export const codes = {
	icon: `const icons = {
  home: 'house',
  ...
  arrow: 'circle-right',
  code: 'code',
} as const;
export type Icons = keyof typeof icons;

export type Props = {
  type: Icons;
}

export default component$((props: DeepGuard<Props>) => {
  return (
    <i class={ \`icon fa-solid fa-\${icons[props.type]}\` }></i>
  )
});`,
	types: `import type { JSX } from "@solidjs/web";

export type DomAttributes = {
  div: JSX.IntrinsicElements['div'];
  section: JSX.IntrinsicElements['section'];
  a: JSX.IntrinsicElements['a'];
  h: JSX.IntrinsicElements['h1'];
  p: JSX.IntrinsicElements['p'];
  ul: JSX.IntrinsicElements['ul'];
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';`,
	pageTitle: `type IconProps = Pick<PropsOf<typeof Icon>, 'type'>;
type Props = DomAttributes['h'] & {
  icon: IconProps['type'];
};

export default component$((props: DeepGuard<Props>) => {
  return (
    <h1 class="page_title">
      <Icon type={ props.icon } />
      <span>
        <Slot />
      </span>
    </h1>
  )
});`,
	group: `type Props = DomAttributes['div'] & {
  direction?: Directions;
  marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}`
} as const;
