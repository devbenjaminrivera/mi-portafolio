{/* Background video - full bleed, muted, autoplay, loop */}
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "right center",
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <source src="/images/fondoreal1.mp4" type="video/mp4" />
        </video>