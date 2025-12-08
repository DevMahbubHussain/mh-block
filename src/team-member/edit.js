import { __ } from "@wordpress/i18n";
import { trash } from "@wordpress/icons";

import {
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from "@wordpress/block-editor";

import "./editor.scss";
import { TextareaControl } from "@wordpress/components";
import { Button } from "@wordpress/components";
import { PanelBody } from "@wordpress/components";
import { TextControl } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const blockProps = useBlockProps({
		style: { border: "5px solid red", padding: "10px" },
	});
	const { name, title, bio, photoUrl, socialLinks } = attributes;

	// Add social Links
	const addLinks = () => {
		setAttributes({
			socialLinks: [
				...socialLinks,
				{
					id: new Date().toString(),
					platform: "",
					url: "",
				},
			],
		});
	};

	// Update Social Links
	const updateLinks = (index, key, value) => {
		const newLinks = socialLinks.map((link, i) => {
			if (i === index) {
				return { ...link, [key]: value };
			}
			return link;
		});
		setAttributes({
			socialLinks: newLinks,
		});
	};

	// Remove social Links
	const removeLinks = (id) => {
		const newLinks = socialLinks.filter((link, i) => i !== id);
		setAttributes({ socialLinks: newLinks });
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title="Social Links Settings">
					{socialLinks.map((link, index) => (
						<div
							key={link.id}
							className="social-link-item"
							style={{
								marginBottom: "10px",
								padding: "10px",
								border: "1px solid #ddd",
							}}
						>
							<TextControl
								label={__("Platform", "MhBlock")}
								value={link.platform}
								onChange={(value) => updateLinks(index, "platform", value)}
							/>
							<TextControl
								label={__("URL", "MhBlock")}
								value={link.url}
								onChange={(value) => updateLinks(index, "url", value)}
							/>
							<Button onClick={() => removeLinks(index)} icon={trash}>
								{__("Remove Link", "mhblock")}
							</Button>
						</div>
					))}
					<Button onClick={() => addLinks()}>
						{__("Add Link", "mhblock")}
					</Button>
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				<MediaUploadCheck>
					<MediaUpload
						value={photoUrl}
						type="image"
						onSelect={(media) => setAttributes({ photoUrl: media.url })}
						render={({ open }) => (
							<Button onClick={open}>
								{photoUrl ? "Update Photo" : " Upload Photo "}
							</Button>
						)}
					/>
				</MediaUploadCheck>
				{photoUrl && (
					<img
						src={photoUrl}
						style={{
							width: "100px",
							height: "100px",
							border: "2px solid green",
						}}
					/>
				)}
				<RichText
					label="Enter Your Name"
					value={name}
					onChange={(newName) => setAttributes({ name: newName })}
				/>

				<RichText
					label="Enter Your Title"
					value={title}
					onChange={(newTitle) => setAttribute({ name: newTitle })}
				/>

				<TextareaControl
					label="Enter Your Bio"
					value={bio}
					onChange={(newbio) => setAttribute({ name: newbio })}
				/>

				{socialLinks.length > 0 && (
					<div className="team-socials-preview" style={{ marginTop: "10px" }}>
						<strong>Social: </strong>
						{socialLinks.map((link) => (
							<span key={link.id} style={{ marginRight: "5px" }}>
								<a href="#" onClick={(e) => e.preventDefault()}>
									{link.platform}
								</a>
							</span>
						))}
					</div>
				)}
			</div>
		</>
	);
}
