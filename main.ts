import {
    BackgroundMode,
    Color,
    PerspectiveCamera,
    SplatLoader,
    SplatUtils,
    Vector3,
    createViewer,
    setViewerConfig,
} from '@manycore/aholo-viewer';
import { ViewerWalkMode, WalkThirdPersonCharacter } from './walk-lib.ts';

const SPLAT_URL = import.meta.env.BASE_URL + 'brush50000_hd.ply';
const VOXEL_META_URL = './voxel-output/voxel-meta.json';
const VOXEL_BIN_URL = './voxel-output/voxel.bin';
const CHARACTER_MODEL_URL = 'https://holo-cos.aholo3d.cn/aholo-opensource/gs_file/misc/man-final.755ce8ea.glb';

const container = document.getElementById('viewer-container') as HTMLElement;
const instructions = document.getElementById('instructions') as HTMLElement;
const instructionsTitle = instructions.querySelector('.title') as HTMLElement;
const instructionsHint = instructions.querySelector('.hint') as HTMLElement;

const FLY_HINT =
    '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move · <kbd>Q</kbd><kbd>E</kbd> up/down · drag to look';

/** Update the compact status pill in the corner without replacing its icon markup. */
function setStatus(title: string, hint: string, isError = false) {
    instructionsTitle.textContent = title;
    instructionsHint.innerHTML = hint;
    instructions.classList.toggle('error', isError);
}

async function main() {
    setStatus('Loading', '');

    const viewer = createViewer('example-viewer', container, {});
    const camera = new PerspectiveCamera(60, 1, 0.1, 2000000);

    // Keep the canvas and camera aspect in sync with the container size, including
    // fullscreen enter/exit (the browser resizes the viewport without a plain `resize` event
    // firing reliably on every platform, so `fullscreenchange` is also handled explicitly).
    const resize = () => {
        viewer.resize();
        const { width, height } = viewer.getSize();
        const aspect = width > 0 && height > 0 ? width / height : 1;
        if (Number.isFinite(aspect) && Math.abs(camera.aspect - aspect) > 0.001) {
            camera.aspect = aspect;
            camera.updateProjectionMatrix();
        }
    };
    window.addEventListener('resize', resize);
    document.addEventListener('fullscreenchange', resize);
    container.addEventListener('dblclick', () => {
        if (document.fullscreenElement) {
            void document.exitFullscreen();
        } else {
            void container.requestFullscreen();
        }
    });

    // Load splat
    setStatus('Loading', 'Fetching brush50000_hd.ply (~67 MB, full detail)&hellip;');
    const response = await fetch(SPLAT_URL);
    if (!response.ok) {
        setStatus('Error', `Failed to fetch: ${response.status}`, true);
        return;
    }
    const buffer = await response.arrayBuffer();
    const u8 = new Uint8Array(buffer);
    const type = SplatLoader.detectSplatFileType(SPLAT_URL, u8);

    if (type === undefined) {
        setStatus('Error', 'Unknown splat file type', true);
        return;
    }

    setStatus('Loading', 'Parsing splat data&hellip;');
    const splatData = await SplatLoader.parseSplatData(
        type,
        u8,
        SplatLoader.SplatPackType.Compressed,
    );
    const splat = await SplatUtils.createSplat(splatData);

    const scene = viewer.getScene();
    scene.add(splat);
    viewer.setCamera(camera);

    setViewerConfig(viewer, {
        pipeline: {
            Background: {
                background: {
                    active: BackgroundMode.BasicBackground,
                    basic: { color: new Color(0, 0, 0), alpha: 1 },
                },
                ground: { enabled: false },
            },
            Splatting: {
                enabled: true,
                // Quality-first settings for the full-detail (SH degree 3) scene.
                pack: {
                    precalculateEnabled: true,
                    cameraRelativeEnabled: false,
                    sortedLayoutEnabled: false,
                },
                raster: {
                    preBlurAmount: 0.3,
                    blurAmount: 0,
                    focalAdjustment: 2,
                    detailCullingThreshold: 1,
                    maxPixelRadius: 1024,
                },
            },
            TAA: { enabled: false },
        },
    });

    // Set up walk mode
    const walk = new ViewerWalkMode(container);
    walk.thirdPersonEnabled = true;
    walk.setThirdPersonCamera(3.6, 1.25, 0.8, 10);

    // Spawn near the brush scene center (Y-up after the (x,y,z)->(x,z,-y) rotation).
    walk.startAtPose(new Vector3(8.3, 2.3, -3.0), 0, 0);

    // Free-fly mode: voxel collision is disabled, so no collision data is loaded.
    void VOXEL_META_URL;
    void VOXEL_BIN_URL;

    // Start the render loop
    setStatus('Fly Mode', `${FLY_HINT} &middot; loading avatar&hellip;`);

    let lastTime = performance.now();
    let characterLoaded = false;
    let thirdPerson: WalkThirdPersonCharacter | null = null;

    const render = () => {
        const now = performance.now();
        const dt = Math.min(0.1, (now - lastTime) / 1000);
        lastTime = now;

        walk.update(dt);

        if (characterLoaded && thirdPerson) {
            thirdPerson.update(walk.getCharacterState(), dt);
        }

        const state = walk.getCameraState();
        camera.scale.copy(state.scale);
        camera.rotation.copy(state.rotation);
        camera.position.copy(state.position);
        camera.updateMatrixWorld(true);

        (viewer as any).forceNextFrameRender = true;
        viewer.render();
        requestAnimationFrame(render);
    };

    resize();
    requestAnimationFrame(render);

    // Load character model in background
    try {
        thirdPerson = new WalkThirdPersonCharacter(scene as any, viewer, CHARACTER_MODEL_URL);
        thirdPerson.setEnabled(true);
        const ac = new AbortController();
        await thirdPerson.waitUntilReady(ac.signal);
        characterLoaded = true;
        setStatus('Fly Mode', FLY_HINT);
    } catch (e) {
        console.error('Character model load failed:', e);
        setStatus('Fly Mode', `${FLY_HINT} &middot; avatar failed to load`, true);
    }
}

main().catch(err => {
    console.error('Fatal error:', err);
    const el = document.getElementById('error-log');
    if (el) el.innerText = String(err) + '\n' + (err.stack || '');
    setStatus('Error', String(err.message || err), true);
});
