export default function BackgroundLayer() {
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[10%] h-[10%] bg-solutions-primary rounded-full blur-[10px] mix-blend-normal animate-float"></div>
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[10%] h-[10%] bg-solutions-primary rounded-full blur-[10px] mix-blend-normal"
          style={{ animationDelay: "-2s" }}
        ></div>
      </div>
    </>
  );
}
