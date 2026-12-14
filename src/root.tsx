import { component$ } from "@qwik.dev/core";
import { DocumentHeadTags, RouterOutlet, useQwikRouter } from "@qwik.dev/router";
// import { SSRRaw } from "@qwik.dev/core/internal";
// import WithComments from "@/_global/snippets/withComments.html?raw";
import "./global.css";

export default component$(() => {
	useQwikRouter();

	return (
		<>
			<head>
				<meta charset="utf-8" />
				<DocumentHeadTags />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.png" />
				<link rel="apple-touch-icon" href="/favicon.png" />
				<link rel="stylesheet" href="https://use.fontawesome.com/releases/v6.2.0/css/all.css" />
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
				<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+2:wght@400&display=swap" />
				{/* <SSRRaw data={ WithComments } /> */}
			</head>
			<body lang="ja">
				<RouterOutlet />
			</body>
		</>
	);
});
