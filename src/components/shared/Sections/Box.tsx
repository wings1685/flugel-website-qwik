import { component$, Slot } from "@qwik.dev/core";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Box.sass";

export default component$((props: DeepGuard<DomAttributes['div']>) => {
	return (
		<div { ...props } class={[ 'box', props.class ]}>
			<Slot />
		</div>
	)
});
