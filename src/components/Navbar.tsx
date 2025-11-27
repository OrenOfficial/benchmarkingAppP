import Image from "next/image";
import React from "react";

const Navbar = () => {
	return (
		<header className="text-gray-600 body-font border-b shadow-sm">
			<div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
				<a
					href="/"
					className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0"
				>
					<Image
						src="https://wsrv.nl/?url=https://i.ibb.co/9sSYM3v/image.png"
						alt="logo"
						width={1000}
						height={1000}
						className="h-10 w-auto"
					/>
				</a>
				<nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-400	flex flex-wrap items-center text-base justify-center">
					Benchmarking
				</nav>
			</div>
		</header>
	);
};

export { Navbar };
