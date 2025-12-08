import { __ } from "@wordpress/i18n";

import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

import "./editor.scss";

export default function Edit() {
	const blockProps = useBlockProps({
		style: {
			border: "2px solid #dddddd",
			padding: "10px",
		},
	});
	return (
		<div {...blockProps}>
			<InnerBlocks
				allowedBlocks={["mhblock/team-member"]}
				renderAppender={() => 
					<InnerBlocks.ButtonBlockAppender />
				}
			/>
		</div>
	);
}
