import Link from "next/link"

interface IButton {
    href: string,
    title: string,
}

const Button = ({ href, title }: IButton) => {
    return (
        <>
            <Link href={href} className="px-3 py-2 bg-transparent rounded-full hover:bg-gray-700 text-gray-400">{title}</Link>
        </>
    )
}

export default Button