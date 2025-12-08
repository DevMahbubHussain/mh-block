import { RichText, useBlockProps } from "@wordpress/block-editor";
export default function save({ attributes }) {
	const { message, bgColor,alertType } = attributes;
	const blockProps = useBlockProps.save({
        className: `alert-type-${alertType}`,
        style: { backgroundColor: bgColor, padding: "10px" },
    });
	return (
		<>
		<div {...blockProps}>
            <RichText.Content 
			tagName="h2" 
			value={message} />
        </div>
		</>
	);
}
