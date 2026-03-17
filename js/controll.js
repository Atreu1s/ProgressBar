class ProgressBar {
    constructor(progressbar) {
        this.root = progressbar;
        this.progress = this.root.querySelector('.progressbar_progres');
        this.progressBar = this.root.querySelector('.progressbar_svg');
        //this.fullsvg = this.root.querySelector('.progressbar_rotate'); // for test
        this.radius = 30;
        this.circleLength = 2 * Math.PI * this.radius;
    }

    setValue(value) {
        if (value < 0 || value > 100) {
            console.error('Value must be between 0 and 100');
            return;
        } else {
            // 125 = 50% 
            // 65,5 = 25%
            // 251 / 100 = 2.51 (1% = 2.51)
            // 10% = 25.1 (90% in return)
            // 251 = 0%
            // 251 - 25.1 = 225.9 (10%)
            const progress = this.circleLength - (this.circleLength / 100 *value);
            this.progress.setAttribute('stroke-dashoffset', progress);
            console.log(progress);

            // How neon backlight
            // const shadow = value / 10; // adding glow
            // this.progress.style.filter = `drop-shadow(0 0 ${shadow}px blue)`;

            // Color saturation as percentage increases
            // const colorSaturation = value;
            // this.progress.style.stroke = `rgb( ${120 - colorSaturation} , ${120 - colorSaturation}, 255)`;
        }
    }

    setAnimate(checked) {
        if (checked) {
            this.progress.classList.add('progressbar_animate');
        } else {
            this.progress.classList.remove('progressbar_animate');
        }
    }

    setHidden(checked) {
        if (checked==true) {
            this.progressBar.classList.add('progressbar_hidden');
            console.log('hidden');
        } else {
            this.progressBar.classList.remove('progressbar_hidden');
        }
        console.log(checked);
    }
}