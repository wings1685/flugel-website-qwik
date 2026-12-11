import { component$, Slot } from "@qwik.dev/core";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Section.sass";

export default component$((props: DeepGuard<DomAttributes['section']>) => {
	return (
		<section { ...props } class={[ 'section', props.class ]}>
			<Slot />
		</section>
	)
});
