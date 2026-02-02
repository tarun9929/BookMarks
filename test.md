```html
<div class="root">
    <div class="container" id="left">
        <div class="left-child child">

        </div>
        <div class="left-child child">

        </div>
    </div>
    <div class="container" id="right">
        <div class="right-child child">

        </div>
        <div class="right-child child">

        </div>
    </div>
</div>
<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    .root {
        width: 100vw;
        height: 100vh;
        background: #FADE8B;
        position: relative;
        display: flex;
        justify-content: center;
    }

    .container {
        position: absolute;
    }

    .child {
        width: 100px;
        height: 100px;
        border: 10px solid black;
    }

    .left-child {
        background-color: #DE9473;
    }

    #left {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        top: 50%;
        transform: translateY(-50%);
        height: 260px;
    }

    #right {
        background: none;
        display: flex;
        width: 260px;
        top: 50%;
        transform: translateY(-50%);
        justify-content: space-between;
    }
</style>

```

<!-- OBJECTIVE -->
<!-- Write HTML/CSS in this editor and replicate the given target image in the least code possible. What you write here, renders as it is -->

<!-- SCORING -->
<!-- The score is calculated based on the number of characters you use (this comment included :P) and how close you replicate the image. Read the FAQS (https://cssbattle.dev/faqs) for more info. -->

<!-- IMPORTANT: remove the comments before submitting -->