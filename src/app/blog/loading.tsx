export default function Loading() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <h2 className="w-[10ch] overflow-hidden whitespace-nowrap 
      border-r-4 border-black font-mono text-2xl font-bold 
      animate-[typing_2s_steps(10)_infinite,blink_0.75s_step-end_infinite]">
                Loading...
            </h2>
        </div>
    );
}
