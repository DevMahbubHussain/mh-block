import { __ } from "@wordpress/i18n";

import {
	useBlockProps,
	InspectorControls,
	RichText,
} from "@wordpress/block-editor";

import "./editor.scss";
import { ColorPalette, PanelBody } from "@wordpress/components";
import { SelectControl } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const { message, alertType, bgColor } = attributes;
	const colors = [
		{ name: "red", color: "#f00" },
		{ name: "white", color: "#fff" },
		{ name: "blue", color: "#00f" },
	];
	const alertOptions = [
		{ label: __("Success", "mhblock"), value: "success" },
		{ label: __("Warning", "mhblock"), value: "warning" },
		{ label: __("Error", "mhblock"), value: "error" },
	];
	return (
		<>
			<InspectorControls>
				<PanelBody title={__("Notice Settings", "mhblock")} initialOpen={true}>
					<p>Alert Type:</p>
					<SelectControl
						label={__("Alert Type:", "mhblock")}
						value={alertType}
						options={alertOptions}
						onChange={(newAlertType) =>
							setAttributes({ alertType: newAlertType })
						}
					/>
					<ColorPalette
						colors={colors}
						value={bgColor}
						onChange={(val) => setAttributes({ bgColor: val })}
					/>
				</PanelBody>
			</InspectorControls>
			<div
				{...useBlockProps({
					className: `alert-type-${alertType}`,
					style: { backgroundColor: bgColor, padding: "10px" },
				})}
			>
				<RichText
					tagName="h2"
					value={message}
					onChange={(val) => setAttributes({ message: val })}
					allowedFormats={["core/bold", "core/italic"]}
					placeholder={__("Message...")}
					type="EndTag"
				/>
			</div>
		</>
	);
}
