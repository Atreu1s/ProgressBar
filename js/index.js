document.addEventListener('DOMContentLoaded', () => {
    const ProgressBarElement = document.getElementById('progressbar');
    const progressBar = new ProgressBar(ProgressBarElement);

    const ProgressValue = document.getElementById('progress_value');
    const ProgressAnimate = document.getElementById('progress_animate');
    const ProgressHidden = document.getElementById('progress_hidden');

    ProgressValue.addEventListener('input', (event) => {
        //return value;
        progressBar.setValue(event.target.value);
        //console.log(event.target.value); 
    })

    ProgressAnimate.addEventListener('change', (event) => {
        //return value;
        progressBar.setAnimate(event.target.checked);
        //console.log(event.target.checked); 
    })

    ProgressHidden.addEventListener('change', (event) => {
        //return value;
        progressBar.setHidden(event.target.checked);
        console.log(event.target.checked); 
    })
})
console.log(2*Math.PI*30);

