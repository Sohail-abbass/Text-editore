import './header.css'
 const Header = ({ onPublish }) => {
    return (
        <div className='header'>
            <div className="left">
                <h2>Medium</h2>
                <h4>Draft in Muhammad Sohail</h4>
            </div>
            <div className="right">
                <button onClick={onPublish}>Publish</button>
                <img className="profile-img"
                    src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500'
                    alt="profile"
                />      </div>
        </div>
    );
};
export default Header;
