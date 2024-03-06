import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {

    function isActive(page) {
        const pathname = usePathname();
        if (page == pathname) {
            return 'active';
        } else {
            return '';
        }
    }

    return (
        <nav class="navbar fixed-bottom p-0 mt-5 border-top shadow-lg text-body-secondary bg-body-tertiary nav-justified"> 
            <Link class={`nav-link border-end ${isActive('/')}`} href="/">
                <i className="bi bi-wallet2 d-block fs-5"></i>
                Budget
            </Link>
            <Link className={`nav-link border-end ${isActive('/goal')}`} href="/goal">
                <i class="bi bi-cash-stack d-block fs-5"></i>
                Goal
            </Link>
            <Link class={`nav-link ${isActive('/savings')}`} href="/savings">
                <i class="bi bi-piggy-bank d-block fs-4"></i>
                Savings
            </Link>
            {/* <Link class="nav-link" href="/spending">
                <i class="bi bi-table d-block fs-5"></i>
                Spending
            </Link>
            
            
            <Link className='nav-link' href='/account'>
                <i class="bi bi-gear d-block fs-4"></i>
                Account
            </Link> */}
        </nav>
    )
}