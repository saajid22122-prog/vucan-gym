import './LoadingScreen.css';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060A]">
            <div className="hand">
                <div className="palm"></div>
                <div className="thumb"></div>
                <div className="finger"></div>
                <div className="finger"></div>
                <div className="finger"></div>
                <div className="finger"></div>
            </div>
        </div>
    );
};

export default LoadingScreen;
