import { __ } from "@wordpress/i18n";

import {
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from "@wordpress/block-editor";

import "./editor.scss";
import { PanelBody, TextareaControl } from "@wordpress/components";
import { Button } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const { name, title, message, phtoUrl } = attributes;
	return (
		<>
			<InspectorControls>
				<PanelBody
					title={__("Testimonial Settings", "mhblock")}
					initialOpen={true}
				>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={(media) => setAttributes({ phtoUrl: media.url })}
							value={phtoUrl}
							 type="image"
							render={({ open }) => (
								<Button onClick={open}>
									{phtoUrl ? "Update Photo" : " Upload Photo "}
								</Button>
							)}
						/>
					</MediaUploadCheck>
					{phtoUrl && (
						<img src={phtoUrl} style={{ width: "150px", height: "150px" }} />
					)}
				</PanelBody>
			</InspectorControls>

			<div
				{...useBlockProps({
					style: {
						border: "1px solid #ccc",
						padding: "10px",
					},
				})}
			>
				<h3>Tem Member Preview</h3>
				<MediaUploadCheck>
					<MediaUpload
						onSelect={(media) => setAttributes({ phtoUrl: media.url })}
						value={phtoUrl}
						render={({ open }) => (
							<Button onClick={open}>
								{phtoUrl ? "Update Photo" : " Upload Photo "}
							</Button>
						)}
					/>
				</MediaUploadCheck>
				{phtoUrl && (
					<img src={phtoUrl} style={{ width: "150px", height: "150px" }} />
				)}
				<RichText
					value={name}
					onChange={(val) => setAttributes({ name: val })}
					placeholder="Name"
				/>

				<RichText
					value={title}
					onChange={(val) => setAttributes({ title: val })}
					placeholder="Title"
				/>

				<TextareaControl
					value={message}
					onChange={(val) => setAttributes({ message: val })}
					placeholder="message"
				/>
			</div>
		</>
	);
}
