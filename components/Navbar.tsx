import Image from 'next/image'
import Link from 'next/link'
import Search from './SearchDoc'
import { ModeToggle } from './ModeToggle'
import Button from './Button'

const Navbar = () => {
return (
    <>
        <nav className='bg-[#ffffff] dark:bg-[#23272f] p-2 flex flex-row items-center gap-2 justify-evenly'>
            <Image src="/logo.png" alt="logo" width={48} height={48} />
            <Link href="/version" className='text-gray-400 text-sm hover:underline hover:text-blue-400'>v19.2</Link>
            <Search/>
            <Button href="/learn" title="Learn" />
            <Button href="/reference" title="Reference" />
            <Button href="/community" title="Community" />
            <Button href="/blog" title="Blog" />
            <ModeToggle/>
            <Link href="https://github.com/xolmatov-sanjarbek" target='_blank'>
                <Image src="/github-light.svg" alt="GitHub icon" width={27} height={27} />
            </Link>
            <Link href="/">
                <Image src="/language.svg" alt="translate icon" width={27} height={27} />
            </Link>
        </nav>
    </>
)
}

export default Navbar