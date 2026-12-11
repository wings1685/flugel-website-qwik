import { component$, Slot } from "@qwik.dev/core";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Paragraph.sass";

type Props = (DomAttributes['p'] & {
	as?: 'p';
}) | (DomAttributes['div'] & {
	as: 'div';
});

export default component$((props: DeepGuard<Props>) => {
	const Component = props.as ?? 'p';

	return (
		<Component { ...props } class={[ 'paragraph', props.class ]}>
			<Slot />
		</Component>
	)
});
