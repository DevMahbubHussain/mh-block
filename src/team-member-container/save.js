import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
export default function save() {
	const blockProps = useBlockProps.save({
		style: {
			border: "2px solid #dddddd",
			padding: "10px",
		},
	});
	return (
		<>
			<div {...blockProps}>
				<InnerBlocks.Content/>
			</div>
		</>
	);
}
