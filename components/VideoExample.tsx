const VideoExample = () => {
    const VideoCode = `function Video({ video }) {
    return (
        <div>
            <Thumbnail video={video} />
            <a href={video.url}>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
            </a>
            <LikeButton video={video} />
        </div>
    );
}`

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
            </div>
            <div>
                <div className="max-w-xl">
                    <div className="bg-[#23272F] w-full rounded-t-xl flex justify-baseline pl-4 py-3">
                        <p className="text-sm text-gray-400">Video.js</p>
                    </div>
                    <div className="bg-[#16181D]">
                        <pre className="overflow-x-auto text-left text-sm p-4"><code>{VideoCode}</code></pre>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VideoExample