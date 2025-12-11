import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Navbar from '../../components/Navbar'
import TopNew from '../../components/TopNew'
export default function Home() {
    return(
        <div className='homepage'>
            <Header/>
            <Navbar/>
            <TopNew/>
            <TopNew/>
            <TopNew/>
            <TopNew/>
            <TopNew/>
            <Footer/>
        </div>
    )
}