import { RichText, useBlockProps } from "@wordpress/block-editor";
import { TextareaControl } from "@wordpress/components";
export default function save({ attributes }) {
	const blockProps = useBlockProps.save({
		style: {
			border: "1px solid #ccc",
			padding: "10px",
		},
	});
	const { name, title, message, phtoUrl } = attributes;
	return (
		<>
			<div {...blockProps}>
				{phtoUrl && (
					<img src={phtoUrl} style={{ width: "150px", height: "150px" }} />
				)}
				<RichText.Content  value={name} />
				<RichText.Content value={title} />
				{message}
			</div>
		</>
	);
}
