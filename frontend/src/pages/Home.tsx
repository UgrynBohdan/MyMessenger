import Header from "../components/Header"


function Home() {
    return (
        <>
            <Header />

            <div className="homeDescription">
                <h2>Привіт! Це сайт для переписок.</h2>
                <p>Поки що є тільки можливість авторизуватися, але я повільно додаю функціонал, тому все скоро буде!</p>
            </div>
        </>
    )
}

export default Home