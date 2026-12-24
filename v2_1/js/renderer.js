import { CONFIG } from "./config.js";

export class Renderer {

    constructor(game) {

        this.game = game;

    }

    draw() {

        const game = this.game;

        const ctx = this.game.ctx;
        const canvas = this.game.canvas;

        const maze = this.game.maze;
        const eel = this.game.eel;

        // 背景
        let grad;

        if (maze.stage === 2) {

            // Stage2: TOXIC POP（毒々しい感染水）
            grad = ctx.createLinearGradient(
                0,
                0,
                0,
                canvas.height
            );

            grad.addColorStop(0.0, "#A6C94A"); // 水面：毒々しいライム
            grad.addColorStop(0.5, "#65A987"); // 中層：濁ったミント
            grad.addColorStop(1.0, "#286B68"); // 深部：深いターコイズ

        } else {

            // Stage1: 澄んだ水中遺跡
            grad = ctx.createLinearGradient(
                0,
                0,
                0,
                canvas.height
            );

            grad.addColorStop(0.0, "#BDEFF2"); // 水面に近い明るい水色
            grad.addColorStop(0.5, "#78D0D2"); // 中層の青緑
            grad.addColorStop(1.0, "#267F91"); // 深部の落ち着いた青緑

        }

        ctx.fillStyle = grad;
        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        // --------------------
        // Stage1：水中に差し込む光
        // --------------------

        if (maze.stage === 1) {

            ctx.save();

            // 光のゆるやかな揺らぎ
            ctx.globalAlpha =
                0.725 + Math.sin(performance.now() * 0.0015) * 0.27

            // 光線のゆるやかな横揺れ
            const lightShift =
                Math.sin(performance.now() * 0.0007) * canvas.width * 0.008;

            const light = ctx.createLinearGradient(
                0,
                0,
                0,
                canvas.height * 0.8
            );

            light.addColorStop(0.0, "rgba(255,255,230,0.0)");
            light.addColorStop(0.25, "rgba(230,255,245,0.38)");
            light.addColorStop(1.0, "rgba(220,255,250,0.0)");

            ctx.fillStyle = light;

            // 左側から差し込む光
            ctx.beginPath();
            ctx.moveTo(canvas.width * 0.04, 0);
            ctx.lineTo(canvas.width * 0.16, 0);
            ctx.lineTo(canvas.width * 0.52 + lightShift, canvas.height * 0.8);
            ctx.lineTo(canvas.width * 0.18 + lightShift, canvas.height * 0.8);
            ctx.closePath();
            ctx.fill();

            // 右側から差し込む光
            ctx.beginPath();
            ctx.moveTo(canvas.width * 0.25, 0);
            ctx.lineTo(canvas.width * 0.37, 0);
            ctx.lineTo(canvas.width * 0.98 + lightShift, canvas.height * 0.8);
            ctx.lineTo(canvas.width * 0.68 + lightShift, canvas.height * 0.8);
            ctx.closePath();
            ctx.fill();

            ctx.restore();

        }

        // --------------------
        // Stage1：水中を漂う微細な浮遊粒子
        // --------------------

        if (maze.stage === 1) {

            ctx.save();

            const time = performance.now() * 0.008;

            for (let i = 0; i < 22; i++) {

                // 粒子ごとに異なる初期位置
                const baseX = (i * 137.5) % canvas.width;
                const baseY = (i * 83.7) % canvas.height;

                // ゆっくり漂う
                const x = (baseX + time * (0.3 + (i % 3) * 0.15))
                    % canvas.width;

                const y = (baseY + Math.sin(time * 0.03 + i) * 5
                    + time * 0.03) % canvas.height;

                const radius = 1.5 + (i % 3) * 0.5;

                ctx.globalAlpha = 0.25 + (i % 3) * 0.05;
                ctx.fillStyle = "#E8FFFF";

                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fill();

            }

            ctx.restore();

        }

        // --------------------
        // Stage1：水底に揺らめく反射光
        // --------------------

        if (maze.stage === 1) {

            ctx.save();

            const time = performance.now() * 0.0005;

            // 横長の反射光を3本描く
            for (let i = 0; i < 3; i++) {

                const x =
                    canvas.width * (0.12 + i * 0.27)
                    + Math.sin(time + i) * canvas.width * 0.015;

                const y =
                    canvas.height * (0.48 + i * 0.11)
                    + Math.sin(time * 0.8 + i) * canvas.height * 0.008;

                const w = canvas.width * 0.25;
                const h = canvas.height * 0.018;

                ctx.fillStyle = i === 2
                    ? "rgba(170, 235, 225, 0.08)"
                    : "rgba(220, 255, 245, 0.08)";

                ctx.beginPath();

                ctx.moveTo(x, y);

                ctx.quadraticCurveTo(
                    x + w * 0.25,
                    y - h * 1.5,
                    x + w * 0.5,
                    y
                );

                ctx.quadraticCurveTo(
                    x + w * 0.8,
                    y + h * 1.5,
                    x + w,
                    y - h * 0.2
                );

                ctx.quadraticCurveTo(
                    x + w * 0.75,
                    y + h * 0.5,
                    x + w * 0.5,
                    y + h * 0.2
                );

                ctx.quadraticCurveTo(
                    x + w * 0.2,
                    y + h,
                    x,
                    y
                );

                ctx.closePath();
                ctx.fill();

            }

            ctx.restore();

        }

        // --------------------
        // Stage2：TOXIC POP：水中の濁り
        // --------------------

        if (maze.stage === 2) {

            const size = Math.min(
                canvas.width,
                canvas.height
            );

            ctx.save();

            // ライムグリーンのスライム状の斑点
            const drawBlob = (x, y, rx, ry) => {

                ctx.save();

                ctx.translate(x, y);
                ctx.scale(rx, ry);

                ctx.beginPath();
                ctx.moveTo(0, -1);

                ctx.bezierCurveTo(
                    0.8, -1.2,
                    1.2, -0.3,
                    0.8, 0.4
                );

                ctx.bezierCurveTo(
                    0.5, 1.1,
                    -0.5, 1.2,
                    -0.9, 0.5
                );

                ctx.bezierCurveTo(
                    -1.3, -0.2,
                    -0.7, -0.9,
                    0, -1
                );

                ctx.closePath();
                ctx.fill();

                ctx.restore();

            };

            ctx.fillStyle = "#C4E84A";
            ctx.globalAlpha = 0.20;

            drawBlob(
                canvas.width * 0.18,
                canvas.height * 0.28,
                size * 0.09,
                size * 0.055
            );

            drawBlob(
                canvas.width * 0.78,
                canvas.height * 0.36,
                size * 0.12,
                size * 0.07
            );

            drawBlob(
                canvas.width * 0.35,
                canvas.height * 0.78,
                size * 0.11,
                size * 0.06
            );

            drawBlob(
                canvas.width * 0.88,
                canvas.height * 0.82,
                size * 0.07,
                size * 0.05
            );

            // 小さな毒々しい泡
            ctx.globalAlpha = 0.25;
            ctx.fillStyle = "#D5F45B";

            const bubbles = [
                [0.12, 0.55, 4],
                [0.28, 0.18, 6],
                [0.62, 0.25, 4],
                [0.72, 0.72, 5],
                [0.45, 0.88, 3],
                [0.91, 0.52, 6],
                [0.18, 0.88, 4]
            ];

            for (const b of bubbles) {

                ctx.beginPath();

                ctx.arc(
                    canvas.width * b[0],
                    canvas.height * b[1],
                    b[2],
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }

            ctx.restore();

        }

        // --------------------
        // Stage2：TOXIC POP：水面のゆらぎ
        // --------------------

        if (maze.stage === 2) {

            ctx.save();

            ctx.strokeStyle = "#D5F45B";
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.16;

            const ripples = [
                [0.22, 0.20, 34],
                [0.72, 0.30, 46],
                [0.42, 0.68, 38],
                [0.82, 0.82, 30]
            ];

            const rippleTime = performance.now() * 0.00025;

            for (const r of ripples) {

                const x = canvas.width * r[0];
                const y = canvas.height * r[1];
                const radius = r[2]; 
                
                // ゆっくり広がり、自然に消える三重の波紋
                for (let i = 0; i < 3; i++) {

                    const phase =
                        (rippleTime + i * 0.33) % 1;

                    const scale =
                        0.65 + phase * 0.55;

                    // 広がるにつれて透明にする
                    const fade =
                        Math.sin(phase * Math.PI);

                    ctx.globalAlpha = 0.16 * fade;

                    ctx.beginPath();

                    ctx.arc(
                        x,
                        y,
                        radius * scale,
                        0,
                        Math.PI * 2
                    );

                    ctx.stroke();

                }

                ctx.globalAlpha = 0.16;

            }

            ctx.restore();

        }


        // 壁
        for (const wall of maze.walls) {

            const x = wall.x;
            const y = wall.y;
            const s = maze.tileSize;

            // ベース
            ctx.fillStyle =
                maze.stage === 2
                    ? "#55445F"
                    : CONFIG.COLORS.STAGE1_WALL;

            ctx.fillRect(x, y, s, s);

            // Stage1：石材ごとの微妙な色むら
            if (maze.stage === 1) {

                const tileX = Math.floor(x / s);
                const tileY = Math.floor(y / s);

                const seed = Math.sin(tileX * 127.1 + tileY * 311.7) * 43758.5453;
                const variation = seed - Math.floor(seed);

                ctx.fillStyle = `rgba(210, 230, 220, ${variation * 0.12})`;
                ctx.fillRect(x, y, s, s);

            }

            // Stage1：石材に付着した苔
            if (maze.stage === 1) {

                const tileX = Math.floor(x / s);
                const tileY = Math.floor(y / s);

                const mossSeed =
                    Math.sin(tileX * 73.1 + tileY * 191.7) * 43758.5453;

                const moss = mossSeed - Math.floor(mossSeed);

                // 一部のブロックだけに苔を配置
                if (moss > 0.78) {

                    const posX = Math.sin(tileX * 41.3 + tileY * 17.7);
                    const posY = Math.sin(tileX * 13.7 + tileY * 53.1);

                    const mossX = x + s * (0.25 + (posX + 1) * 0.25);
                    const mossY = y + s * (0.55 + (posY + 1) * 0.15);

                    ctx.save();

                    // 苔の描画範囲をブロック内に制限
                    ctx.beginPath();
                    ctx.rect(x, y, s, s);
                    ctx.clip();

                    ctx.fillStyle = "rgba(91, 125, 78, 0.60)";

                    ctx.beginPath();
                    ctx.moveTo(mossX, mossY);
                    ctx.lineTo(mossX + s * 0.24, mossY - s * 0.10);
                    ctx.lineTo(mossX + s * 0.38, mossY + s * 0.02);
                    ctx.lineTo(mossX + s * 0.22, mossY + s * 0.18);
                    ctx.lineTo(mossX - s * 0.10, mossY + s * 0.14);
                    ctx.closePath();
                    ctx.fill();

                    ctx.restore();
                }
            }

            // Stage1：古い石材のひび割れ
            if (maze.stage === 1) {

                const tileX = Math.floor(x / s);
                const tileY = Math.floor(y / s);

                const crackSeed =
                    Math.sin(tileX * 91.7 + tileY * 137.3) * 43758.5453;

                const crack = crackSeed - Math.floor(crackSeed);

                // ごく一部のブロックだけにひび割れ
                if (crack > 0.84) {

                    // ブロックごとに異なる値を作る
                    const randomValue = (n) => {
                        const v = Math.sin(
                            tileX * (91.7 + n * 13.1) +
                            tileY * (137.3 + n * 17.7)
                        ) * 43758.5453;

                        return v - Math.floor(v);
                    };

                    // 開始位置・長さ・折れ方を個別に決定
                    const edge = Math.floor(randomValue(1) * 4);
                    const pos = 0.2 + randomValue(2) * 0.6;
                    const length = 0.18 + randomValue(3) * 0.22;
                    const bend = (randomValue(4) - 0.5) * 0.18;

                    let points;

                    if (edge === 0) {
                        // 左端から
                        points = [
                            [0, pos],
                            [length, pos + bend],
                            [length * 1.5, pos + bend - 0.05]
                        ];
                    } else if (edge === 1) {
                        // 右端から
                        points = [
                            [1, pos],
                            [1 - length, pos + bend],
                            [1 - length * 1.5, pos + bend - 0.05]
                        ];
                    } else if (edge === 2) {
                        // 上端から
                        points = [
                            [pos, 0],
                            [pos + bend, length],
                            [pos + bend - 0.05, length * 1.5]
                        ];
                    } else {
                        // 下端から
                        points = [
                            [pos, 1],
                            [pos + bend, 1 - length],
                            [pos + bend - 0.05, 1 - length * 1.5]
                        ];
                    }

                    ctx.save();

                    ctx.strokeStyle = "rgba(25, 48, 55, 0.45)";
                    ctx.lineWidth = 1.2;
                    ctx.lineCap = "butt";
                    ctx.lineJoin = "round";

                    ctx.beginPath();
                    ctx.moveTo(x + s * points[0][0], y + s * points[0][1]);
                    ctx.lineTo(x + s * points[1][0], y + s * points[1][1]);
                    ctx.lineTo(x + s * points[2][0], y + s * points[2][1]);
                    ctx.stroke();

                    // 枝分かれ：一部のひび割れだけに追加
                    if (randomValue(5) > 0.5) {

                        // メインのひびから枝を伸ばす
                        const branchStart = points[1];

                        const dx = points[2][0] - points[1][0];
                        const dy = points[2][1] - points[1][1];

                        const direction = randomValue(6) > 0.5 ? 1 : -1;

                        // 枝の長さを少し長めに設定
                        const branchLength = 0.22 + randomValue(7) * 0.15;

                        // メインの線の方向を正規化
                        const magnitude = Math.hypot(dx, dy);

                        // メインの線に対して垂直方向へ分岐
                        const branchX = Math.max(0.05, Math.min(0.95,
                            branchStart[0] - (dy / magnitude) * branchLength * direction
                        ));

                        const branchY = Math.max(0.05, Math.min(0.95,
                            branchStart[1] + (dx / magnitude) * branchLength * direction
                        ));

                        ctx.beginPath();
                        ctx.lineWidth = 1.0;

                        ctx.moveTo(
                            x + s * branchStart[0],
                            y + s * branchStart[1]
                        );

                        ctx.lineTo(
                            x + s * branchX,
                            y + s * branchY
                        );

                        ctx.stroke();
                    }

                    ctx.restore();
                }

            }

            // 左上ハイライト
            ctx.fillStyle = "rgba(255,255,255,0.10)";
            ctx.fillRect(x, y, s, 2);
            ctx.fillRect(x, y, 2, s);

            // 右下シャドウ
            ctx.fillStyle = "rgba(0,0,0,0.18)";
            ctx.fillRect(x, y + s - 2, s, 2);
            ctx.fillRect(x + s - 2, y, 2, s);

            // Stage2：壁の紫色に控えめな色むら
            if (maze.stage === 2) {

                const tileX = Math.floor(x / s);
                const tileY = Math.floor(y / s);

                if ((tileX * 7 + tileY * 11) % 5 === 0) {

                    ctx.save();

                    ctx.globalAlpha = 0.12;
                    ctx.fillStyle = "#A17BB5";

                    ctx.beginPath();
                    ctx.arc(
                        x + s * 0.68,
                        y + s * 0.65,
                        s * 0.22,
                        0,
                        Math.PI * 2
                    );
                    ctx.fill();

                    ctx.restore();
                }
            }

            // Stage2：壁に付着したライムグリーンの斑点
            if (maze.stage === 2) {

                const tileX = Math.floor(x / s);
                const tileY = Math.floor(y / s);

                if ((tileX * 7 + tileY * 11) % 4 === 0) {

                    ctx.save();

                    ctx.globalAlpha = 0.25;
                    ctx.fillStyle = "#B7E84A";

                    ctx.beginPath();
                    ctx.arc(
                        x + s * 0.28,
                        y + s * 0.32,
                        Math.max(2, s * 0.055),
                        0,
                        Math.PI * 2
                    );
                    ctx.fill();

                    ctx.beginPath();
                    ctx.arc(
                        x + s * 0.38,
                        y + s * 0.38,
                        Math.max(1.5, s * 0.035),
                        0,
                        Math.PI * 2
                    );
                    ctx.fill();

                    ctx.restore();
                }
            }

        }
 
        // ゴール

        if (maze.stage === 1) {

            ctx.save();

            // 光のゆるやかな明滅
            const pulse =
                0.65 + Math.sin(performance.now() * 0.003) * 0.35;

            const r = maze.goal.radius;

            // 外側の淡い光
            const glow = ctx.createRadialGradient(
                maze.goal.x,
                maze.goal.y,
                r * 0.2,
                maze.goal.x,
                maze.goal.y,
                r * 1.8
            );

            glow.addColorStop(0, "rgba(255, 255, 255, 0.75)");
            glow.addColorStop(0.5, "rgba(225, 255, 255, 0.40)");
            glow.addColorStop(1, "rgba(225, 255, 255, 0)");

            ctx.globalAlpha = pulse;
            ctx.fillStyle = glow;

            ctx.beginPath();
            ctx.arc(
                maze.goal.x,
                maze.goal.y,
                r * 1.8,
                0,
                Math.PI * 2
            );
            ctx.fill();

            // 中央の神秘的な光
            const core = ctx.createRadialGradient(
                maze.goal.x - r * 0.2,
                maze.goal.y - r * 0.2,
                0,
                maze.goal.x,
                maze.goal.y,
                r
            );

            core.addColorStop(0, "#FFFFFF");
            core.addColorStop(0.45, "#C8FFFF");
            core.addColorStop(1, "#58C8D8");

            ctx.globalAlpha = 1;
            ctx.fillStyle = core;

            ctx.beginPath();
            ctx.arc(
                maze.goal.x,
                maze.goal.y,
                r,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.restore();

        }

        // --------------------
        // 胴体
        // --------------------

        if (eel.body.length > 0) {

            // 波アニメーション
            if (this.waveTime === undefined) {
                this.waveTime = 0;
            }
            this.waveTime += 0.08;

	    // --------------------
	    // 描画用データ生成
	    // --------------------

            const drawPoints = [];

            // 中心線の先頭（鼻先）
            drawPoints.push({
                x: eel.x,
                y: eel.y
            });

            // 頭の節
            drawPoints.push({
                x: eel.head.x,
                y: eel.head.y
            });

            // 胴体
            for (let i = 0; i < eel.body.length; i++) {

                const part = eel.body[i];

                // 前の節（0番は頭）
                const prev =
                    (i === 0)
                        ? eel.head
                        : eel.body[i - 1];

                let dx = prev.x - part.x;
                let dy = prev.y - part.y;

                const len = Math.hypot(dx, dy);

                let nx = 0;
                let ny = 0;

                if (len > 0.001) {
                    nx = -dy / len;
                    ny = dx / len;
                }

                // 中央付近だけ大きく揺らす
                const t = (i + 1) / (eel.body.length + 1);

                const amplitude =
                    Math.sin(t * Math.PI) * 3;

                const offset =
                    Math.sin(this.waveTime - i * 0.55)
                    * amplitude;

                drawPoints.push({

                    x: part.x + nx * offset,
                    y: part.y + ny * offset

                });

            }

	    // --------------------
	    // 描画
	    // --------------------

            // 一本線
	    this.drawBodyLine(ctx, drawPoints);

            // 節
	    this.drawBodySegments(ctx, drawPoints);

	    // 尾端
	    this.drawTailTip(ctx, drawPoints);

            // 胸びれ
	    this.drawPectoralFins(ctx, drawPoints);

            // 胸びれの付け根を胴体で覆う
            const finBase = drawPoints[1];

            const finBaseRadius =
                this.game.maze.tileSize < 40
                    ? CONFIG.BODY_RADIUS * 0.88
                    : CONFIG.BODY_RADIUS;

            tx.fillStyle = CONFIG.COLORS.EEL;
            ctx.beginPath();
            ctx.arc(
                finBase.x,
                finBase.y,
                finBaseRadius,
                0,
                Math.PI * 2
            );
            ctx.fill();

        }

        // 頭
        this.drawHead(ctx, eel);

        // 敵（ウイルス）
        for (const virus of this.game.enemies) {

            if (!virus) continue;

            this.drawVirus(ctx, virus);

        }

        // サバイバルタイマー表示
        if (maze.stage === 2 && !game.isCleared) {

            let elapsed;

            if (game.isGameOver) {

                elapsed = game.gameOverElapsed;

            } else {

                elapsed =
                    (performance.now() - game.startTime) / 1000;

            }

            const remain =
                Math.max(0, game.survivalLimit - elapsed);

            ctx.fillStyle = "rgba(255,255,255,0.9)";
            ctx.font = "bold 26px sans-serif";
            ctx.textAlign = "left";
            ctx.textBaseline = "top";

            ctx.fillText(
                `TIME ${remain.toFixed(1)}`,
                20,
                20
            );

        }

        // クリア演出
        if (game.isCleared) {
            this.drawClearOverlay(ctx, game);
        }

        // GAME OVER 演出
        if (game.isGameOver) {
            this.drawGameOverOverlay(ctx);
        }

    }

    /**
     * ウナギの胴体ラインを描画する
     * @param {CanvasRenderingContext2D} ctx
     * @param {Array} drawPoints
     */
    drawBodyLine(ctx, drawPoints) {

        ctx.strokeStyle = CONFIG.COLORS.EEL;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = drawPoints.length - 1; i > 1; i--) {

            const p0 = drawPoints[i];
            const p1 = drawPoints[i - 1];

            // 尻尾=0、頭=1 の割合
            const t = 1 - (i - 1) / (drawPoints.length - 2);

            // 首は少し細く、中央が最大、尻尾へ向かって細く
            let widthScale =
                0.92 +
                Math.sin(t * Math.PI) * 0.33;

            if (t < 0.25) {

                const k = t / 0.25;

                widthScale *=
                    0.6 + 0.4 * k;

            }

            ctx.lineWidth =
                CONFIG.BODY_RADIUS * 2 * widthScale;

            ctx.beginPath();

            ctx.moveTo(
                p0.x,
                p0.y
            );

            const mx = (p0.x + p1.x) * 0.5;
            const my = (p0.y + p1.y) * 0.5;

            ctx.quadraticCurveTo(
                p0.x,
                p0.y,
                mx,
                my
            );

            ctx.stroke();

        }

    }

    /**
     * ウナギの節を描画する
     * @param {CanvasRenderingContext2D} ctx
     * @param {Array} drawPoints
     */
    drawBodySegments(ctx, drawPoints) {

	ctx.fillStyle = CONFIG.COLORS.EEL;

        for (let i = 1; i < drawPoints.length; i++) {

	    const tailStart = drawPoints.length - 4;

	    // 基本半径（スマホでは少し細く描く）
	    let radius =
    		this.game.maze.tileSize < 40
        	    ? CONFIG.BODY_RADIUS * 0.88
        	    : CONFIG.BODY_RADIUS;

	    // 尾側だけ徐々に細くする
	    if (i >= tailStart) {

    		radius -= (i - tailStart + 1) * 1.0;

	    }

	    // 最小半径を保証
	    radius = Math.max(radius, 1.2);

            ctx.beginPath();

            ctx.arc(
                drawPoints[i].x,
                drawPoints[i].y,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }

    }

    /**
     * ウナギの尾端を描画する
     * @param {CanvasRenderingContext2D} ctx
     * @param {Array} drawPoints
     */
    drawTailTip(ctx, drawPoints) {

        const tail = drawPoints[drawPoints.length - 1];

	const prev1 = drawPoints[drawPoints.length - 2];
	const prev2 = drawPoints[drawPoints.length - 3];

        // 最後の2本のベクトル
	const dx1 = tail.x - prev1.x;
	const dy1 = tail.y - prev1.y;

	const dx2 = prev1.x - prev2.x;
	const dy2 = prev1.y - prev2.y;

	// 現在の向きを70%、一つ前を30%採用
	const currentWeight =
    	    CONFIG.TAIL_DIRECTION_CURRENT;

	const previousWeight =
    	    CONFIG.TAIL_DIRECTION_PREVIOUS;

	const dx =
    	    dx1 * currentWeight +
    	    dx2 * previousWeight;

	const dy =
    	    dy1 * currentWeight +
    	    dy2 * previousWeight;

        const len = Math.hypot(dx, dy);

        if (len > 0.001) {

            const ux = dx / len;
            const uy = dy / len;

            ctx.fillStyle = CONFIG.COLORS.EEL;

            // 方向ベクトルに対して垂直方向
            const px = -uy;
            const py = ux;

            // 尾先の長さ
            const tipLength = CONFIG.TAIL_TIP_LENGTH;

            // 尾先の幅
            const tipWidth  = CONFIG.TAIL_TIP_WIDTH;

	    // 曲線の制御
	    const curveForward = CONFIG.TAIL_CURVE_FORWARD;
	    const curveWidth   = CONFIG.TAIL_CURVE_WIDTH;

	   /*
	    // --------------------
	    // 三角形版
	    // --------------------

            ctx.beginPath();

            // 左根元
            ctx.moveTo(
                tail.x + px * tipWidth,
                tail.y + py * tipWidth
            );

            // 尖った先端
            ctx.lineTo(
                tail.x + ux * tipLength,
                tail.y + uy * tipLength
            );

            // 右根元
            ctx.lineTo(
                tail.x - px * tipWidth,
                tail.y - py * tipWidth
            );

            ctx.closePath();
            ctx.fill();
	   */

	    // --------------------
	    // 涙滴形版（Bezier）
	    // --------------------

	    ctx.beginPath();

	    // 左根元
	    ctx.moveTo(
    	        tail.x + px * tipWidth,
    	        tail.y + py * tipWidth
	    );

	    // 左側の曲線
	    ctx.quadraticCurveTo(
    		tail.x + ux * curveForward + px * curveWidth,
    		tail.y + uy * curveForward + py * curveWidth,
    		tail.x + ux * tipLength,
    		tail.y + uy * tipLength
	    );

	    // 右側の曲線
	    ctx.quadraticCurveTo(
    		tail.x + ux * curveForward - px * curveWidth,
    		tail.y + uy * curveForward - py * curveWidth,
    		tail.x - px * tipWidth,
    		tail.y - py * tipWidth
	    );

	    ctx.closePath();
	    ctx.fill();

        }
    }

    /**
     * ウナギの胸びれを描画する
     * @param {CanvasRenderingContext2D} ctx
     * @param {Array} drawPoints
     */
    drawPectoralFins(ctx, drawPoints) {

	if (drawPoints.length < 4) return;
	
	// 胸びれの付け根（最初の胴体）
	const base = drawPoints[1];

	// 次の節
	const next = drawPoints[2];

	// 胴体の向き
	const bodyDx = base.x - next.x;
	const bodyDy = base.y - next.y;

	const bodyLen = Math.hypot(bodyDx, bodyDy);

	if (bodyLen < 0.001) return;

	const bodyUx = bodyDx / bodyLen;
	const bodyUy = bodyDy / bodyLen;

	const ux = bodyUx;
	const uy = bodyUy;

	const px = -uy;
	const py = ux;

	// 左右の付け根
	const leftFinX  = base.x + px * 2;
	const leftFinY  = base.y + py * 2;

	const rightFinX = base.x - px * 2;
	const rightFinY = base.y - py * 2;

	ctx.fillStyle = CONFIG.COLORS.FIN;


	// ===== 左胸びれ =====
	ctx.beginPath();

	ctx.moveTo(leftFinX, leftFinY);

	ctx.lineTo(
    	    leftFinX - ux * 10 + px * 12,
    	    leftFinY - uy * 10 + py * 12
	);

	ctx.quadraticCurveTo(

    	    leftFinX + px * 20 - ux * 2,
    	    leftFinY + py * 20 - uy * 2,

    	    leftFinX,
    	    leftFinY

	);

	ctx.closePath();
	ctx.fill();


	// ===== 右胸びれ =====
	ctx.beginPath();

	ctx.moveTo(rightFinX, rightFinY);

	ctx.lineTo(
    	    rightFinX - ux * 10 - px * 12,
    	    rightFinY - uy * 10 - py * 12
	);

	ctx.quadraticCurveTo(

    	    rightFinX - px * 20 - ux * 2,
    	    rightFinY - py * 20 - uy * 2,

    	    rightFinX,
    	    rightFinY

	);

	ctx.closePath();
	ctx.fill();
    }

    /**
     * ウナギの頭を描画する
     * @param {CanvasRenderingContext2D} ctx
     * @param {Array} drawPoints
     */
    drawHead(ctx, eel) {
	ctx.save();

        const headCenterX = (eel.x + eel.head.x) * 0.5;
        const headCenterY = (eel.y + eel.head.y) * 0.5;

        ctx.translate(
            headCenterX,
            headCenterY
        );

        ctx.rotate(
            eel.angle
        );

        ctx.fillStyle = CONFIG.COLORS.EEL;

        ctx.beginPath();

        const headWidth =
            CONFIG.BODY_RADIUS * 2.5;

        const headHeight =
            CONFIG.BODY_RADIUS * 1.25;

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            headWidth,
            headHeight,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

	// ===== 左右の目 =====

	ctx.fillStyle = "#2b261d";

	// 左目
	ctx.beginPath();
	ctx.arc(
    	    headWidth * 0.48,
    	    -headHeight * 0.70,
    	    CONFIG.EYE_RADIUS,
    	    0,
    	    Math.PI * 2
	);
	ctx.fill();

	// 右目
	ctx.beginPath();
	ctx.arc(
    	    headWidth * 0.48,
    	    headHeight * 0.70,
    	    CONFIG.EYE_RADIUS,
    	    0,
    	    Math.PI * 2
	);
	ctx.fill();

        ctx.restore();
    }

    /**
     * ウイルスを描画する
     * @param {CanvasRenderingContext2D} ctx
     * @param {Object} virus
     */
    drawVirus(ctx, virus) {

        const spikeCount = 10;

        const inner = virus.radius * 0.9;
        const outer = virus.radius * 1.4;

        ctx.save();
        ctx.translate(virus.x, virus.y);

        // 棘
        ctx.strokeStyle = "rgba(240,68,145,0.9)";
        ctx.lineWidth = 2;

        for (let i = 0; i < spikeCount; i++) {

            const a = i / spikeCount * Math.PI * 2;

            ctx.beginPath();
            ctx.moveTo(
                Math.cos(a) * inner,
                Math.sin(a) * inner
            );

            ctx.lineTo(
                Math.cos(a) * outer,
                Math.sin(a) * outer
            );

            ctx.stroke();

        }

        // 本体
        ctx.fillStyle = "rgba(240,68,145,0.68)";

        ctx.beginPath();
        ctx.arc(0, 0, virus.radius, 0, Math.PI * 2);
        ctx.fill();

        // 核
        ctx.fillStyle = "rgba(141,66,181,0.65)";

        ctx.beginPath();
        ctx.arc(0, 0, virus.radius * 0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

    }

    /**
     * クリア画面を描画
     * @param {CanvasRenderingContext2D} ctx
     * @param {Game} game
     */
    drawClearOverlay(ctx, game) {

        const w = game.canvas.width;
        const h = game.canvas.height;

        // 半透明背景
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(0, 0, w, h);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // CLEAR!
        ctx.fillStyle = "#ffd54f";
        ctx.font = "bold 56px sans-serif";
        ctx.fillText("CLEAR!", w / 2, h / 2 - 60);

        // タイム
        ctx.fillStyle = "white";
        ctx.font = "32px sans-serif";
        ctx.fillText(
            `${game.clearTime.toFixed(2)} sec`,
            w / 2,
            h / 2 + 5
        );

    }

    drawGameOverOverlay(ctx) {

        const w = this.game.canvas.width;
        const h = this.game.canvas.height;

        // 半透明背景
        ctx.fillStyle = "rgba(0,0,0,0.55)";
        ctx.fillRect(0, 0, w, h);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // INFECTED
        ctx.fillStyle = "#8cff9a";
        ctx.font = "bold 60px sans-serif";
        ctx.fillText("INFECTED", w / 2, h / 2 - 20);

    }

}
