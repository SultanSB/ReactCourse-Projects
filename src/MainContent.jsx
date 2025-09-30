import './MainContent.css'
import profileImg from './assets/profileImage.png';
export default function ProfileImage() {
    return (
        <>
            <img src={profileImg} width="100" alt="Image Placeholder"/>
        </>
    )

}

export  function ProfileInfo() {
    return (
        <>
            <div className="profile-info">
                <h1>SULTAN</h1>
                <h3>Frontend Developer</h3>
                <h4>SULTAN.website</h4>
            </div>
            <div className="buttons">
                <button className="email-button">
                    <i className="fa-solid fa-envelope"></i> Email
                </button>
            </div>
            <section>
                <div className="about">
                    <h2>About</h2>
                    <p>I am a frontend developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.</p>
                </div>
                <div className="interests">
                    <h2>Interests</h2>
                    <p>Food expert. Music scholar. Reader. Internet fanatic. Bacon buff. Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.</p>
                </div>
            </section>
        </>

    )
}