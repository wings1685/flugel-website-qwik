import { component$, Slot } from "@qwik.dev/core";
import { Icon } from "../Utils";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import type { PropsOf } from "@qwik.dev/core";
import "./PageTitle.sass";

type IconProps = Pick<PropsOf<typeof Icon>, 'type'>;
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
});
