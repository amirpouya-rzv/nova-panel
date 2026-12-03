type PictureProps = {
  variant?: "glow" | "frame" | "blur";
};

const SRC = "/picture/login-image.webp";

const Picture = ({ variant = "glow" }: PictureProps) => {
  return (
    <div className="order-1 md:-order-1">
      <div className="relative aspect-[12/11] w-full">
        {/* 1) درخشش تار پشت عکس */}
        {variant === "glow" && (
          <>
            <img
              src={SRC}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-contain opacity-70 blur-3xl saturate-150"
            />
            <img
              src={SRC}
              alt="login-image"
              className="relative h-full w-full object-contain drop-shadow-2xl"
            />
          </>
        )}

        {/* 2) قاب شیشه‌ای دور عکس */}
        {variant === "frame" && (
          <>
            <img
              src={SRC}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl"
            />
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[28px] border border-white/30 bg-white/10 p-6 shadow-[0_8px_40px_rgba(0,0,0,0.2)] backdrop-blur-2xl dark:border-white/15 dark:bg-white/5">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />
              <img
                src={SRC}
                alt="login-image"
                className="relative h-full w-full object-contain"
              />
            </div>
          </>
        )}

        {/* 3) خود عکس تار، با هاور واضح */}
        {variant === "blur" && (
          <img
            src={SRC}
            alt="login-image"
            className="h-full w-full object-contain blur-sm transition duration-500 hover:blur-none"
          />
        )}
      </div>
    </div>
  );
};

export default Picture;