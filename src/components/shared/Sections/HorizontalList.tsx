import { component$, Slot } from "@qwik.dev/core";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./HorizontalList.sass";

export default component$((props: DeepGuard<DomAttributes['ul']>) => {
	return (
		<ul { ...props } class={[ 'horizontal_list', props.class ]}>
			<Slot />
		</ul>
	)
});
