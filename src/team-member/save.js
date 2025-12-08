import { RichText, useBlockProps } from "@wordpress/block-editor";
export default function save({ attributes }) {
	const blockProps = useBlockProps.save({
		style: { border: "5px solid red", padding: "10px" },
	});

	const { name, title, bio, photoUrl,socialLinks } = attributes;

	return (
		<>
			<div {...blockProps}>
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

				<RichText.Content value={name} />
				<RichText.Content value={title} />
				{bio}
				{socialLinks.length > 0 && (
                <div className="team-member-social-links">
                    {socialLinks.map(link => (
                        <a 
                            key={link.id}
                            href={link.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={`social-link-${link.platform.toLowerCase()}`}
                        >
                            {link.platform}
                        </a>
                    ))}
                </div>
            )}
			</div>
		</>
	);
}
