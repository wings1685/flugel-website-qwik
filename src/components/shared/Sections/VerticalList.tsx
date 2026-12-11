import { component$, Slot } from "@qwik.dev/core";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./VerticalList.sass";

export default component$((props: DeepGuard<DomAttributes['ul']>) => {
	return (
		<ul { ...props } class={[ 'vertical_list', props.class ]}>
			<Slot />
		</ul>
	)
});
