import { $, component$, useComputed$, useContext } from "@qwik.dev/core";
import { useLocation } from "@qwik.dev/router";
import { provideSignalContext } from "@/_global/contexts";
import { navOpened } from "@/_global/contexts/flags";
import { Glass } from "./";
import "./Header.sass";

export default component$(() => {
	const navOpenedContext = provideSignalContext(useContext(navOpened));
	const loc = useLocation();

	const page = useComputed$(() => loc.url.pathname.replace(/\//g, '') || 'top');

	const handleClick$ = $(async (isController?: boolean) => {
		if (isController) {
			await navOpenedContext.set$(!navOpenedContext.signal.value);
		} else {
			await navOpenedContext.set$(false);
		}
	});

	return (
		<header>
			<input type="checkbox" checked={ navOpenedContext.signal.value } />
			<Glass as="a" mini isDark href="/" icon="home" onClick$={ () => handleClick$() } class={ { active: page.value === 'top' } } data-testid="btn-header-home">
				<p>
					<span>Home</span>
				</p>
			</Glass>
			<Glass as="a" mini isDark href="/archives/" icon="folder" onClick$={ () => handleClick$() } class={ { active: page.value === 'archives' } } data-testid="btn-header-archives">
				<p>
					<span>Archives</span>
				</p>
			</Glass>
			<Glass as="a" mini isDark href="/types/" icon="code" onClick$={ () => handleClick$() } class={ { active: page.value === 'types' } } data-testid="btn-header-types">
				<p>
					<span>Types</span>
				</p>
			</Glass>
			<Glass as="div" mini isDark id="btn_nav" onClick$={ () => handleClick$(true) }>
				<span></span>
			</Glass>
		</header>
	)
});
