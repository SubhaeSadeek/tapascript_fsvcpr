interface Avatar {
	imageURL: string;
	altText: string;
	size: "sm" | "md" | "lg";
}

export const Avatar = ({ imageURL, altText, size = "md" }: Avatar) => {
	const sizeImage = {
		sm: "w-8 h-8",
		md: "w-12 h-12",
		lg: "w-16 h-16",
	};
	return (
		<>
			<img
				src={imageURL}
				alt={altText}
				className={`${sizeImage[size]} rounded-full object-cover border-2 border-gray-200`}
			/>
		</>
	);
};

export default Avatar;
