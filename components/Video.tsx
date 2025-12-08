import Image from "next/image";

const Video = () => {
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
        <div>
            <div className="flex flex-row mt-10">
                <div className="min-w-xl">
                    <div className="bg-[#23272F] w-full rounded-t-xl flex justify-baseline pl-4 py-3">
                        <p className="text-sm text-gray-400">Video.js</p>
                    </div>
                    <div className="bg-[#16181D] rounded-b-2xl">
                        <pre className="overflow-x-auto text-left text-sm py-4 pl-4"><code>{VideoCode}</code></pre>
                    </div>
                </div>
                <div className="min-w-xl bg-linear-to-br from-[#2F304B] via-[#1A3750] to-[#1C403F] flex justify-center items-center mx-auto my-auto py-20 rounded-r-2xl">
                    <div className="bg-white flex flex-row gap-x-2 p-5 rounded-2xl">
                        <div className="bg-blue-950 flex justify-center items-center min-w-36 min-h-20 rounded-2xl">
                            <Image src="/play-icon.png" alt="play-icon" width={32} height={32} />
                        </div>
                        <div className="flex flex-col justify-center items-center mr-32">
                            <h3 className="font-extrabold text-gray-900">My Video</h3>
                            <p className="text-gray-600">Video Description</p>
                        </div>
                        <div className="flex justify-center items-center">
                            <Image src="/like.png" alt="like" width={28} height={28} />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Video