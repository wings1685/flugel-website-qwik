import type { PropsOf } from "@qwik.dev/core";

export type DomAttributes = {
	div: PropsOf<'div'>;
	section: PropsOf<'section'>;
	a: PropsOf<'a'>;
	h: PropsOf<'h1'>;
	p: PropsOf<'p'>;
	ul: PropsOf<'ul'>;
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';

export type DeepGuard<T> = {
	readonly [K in keyof T]: T[K] extends object
		? DeepGuard<T[K]>
		: T[K];
};
