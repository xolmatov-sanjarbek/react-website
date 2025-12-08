import Video from "./Video";

const VideoExample = () => {
    return (
        <div className="bg-[#1A1D23] min-h-xl flex flex-col justify-center items-center text-center py-32">
            <h2 className="text-5xl">Create user interfaces <br /> from components</h2>
            <div className="text-xl mt-10">
                <p>
                    React lets you build user interfaces out of individual pieces called components.
                </p>
                <p>
                    Create your own React components like <span className="bg-[#404756] rounded-md p-1">Thumbnail</span>, <span className="bg-[#404756] rounded-md p-1">LikeButton</span>, and <span className="bg-[#404756] rounded-md p-1">Video</span>.
                </p>
                <p>
                    Then combine them into entire screens, pages, and apps.
                </p>
                <Video />
            </div>
            <h2 className="text-xl my-10 text-center max-w-3xl">
                Whether you work on your own or with thousands of other developers, using React feels the same. It is designed to let you seamlessly combine components written by independent people, teams, and organizations.
            </h2>
        </div>
    )
}

export default VideoExample