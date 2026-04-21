window.cameraInterop = {
    startCamera: async function () {
        try {
            const video = document.getElementById("videoElement");
            const canvas = document.getElementById("overlayCanvas");
            const ctx = canvas.getContext("2d");

            if (!video || !canvas) {
                alert("Video or canvas not found");
                return;
            }

            const stream = await navigator.mediaDevices.getUserMedia({
                video: true
            });

            video.srcObject = stream;

            // Wait until video metadata is loaded
            video.onloadedmetadata = () => {
                video.play();

                // Match canvas size to video resolution
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                // Start drawing loop
                this.drawOverlay(ctx, canvas);
            };

        } catch (err) {
            console.error("Error accessing camera: ", err);
        }
    },

    drawOverlay: function (ctx, canvas) {
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // ---- Fake PCB Board Outline ----
            ctx.strokeStyle = "lime";
            ctx.lineWidth = 3;
            ctx.strokeRect(100, 80, 300, 200);

            // ---- Fake Components ----
            ctx.fillStyle = "red";
            ctx.fillRect(120, 100, 20, 20); // Component 1

            ctx.fillStyle = "blue";
            ctx.fillRect(200, 150, 20, 20); // Component 2

            // ---- Fake Labels ----
            ctx.fillStyle = "white";
            ctx.font = "14px Arial";
            ctx.fillText("R1", 120, 95);
            ctx.fillText("C5", 200, 145);

            requestAnimationFrame(draw);
        }

        draw();
    }
};