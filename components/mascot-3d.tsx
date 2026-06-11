"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function Mascot3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 1.1, 7.5)

    const ambient = new THREE.HemisphereLight(0xffffff, 0xb8c7ff, 2.1)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2)
    keyLight.position.set(3, 5, 4)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xf8d56b, 1.4)
    fillLight.position.set(-4, 2, 3)
    scene.add(fillLight)

    const group = new THREE.Group()
    scene.add(group)

    const blue = new THREE.MeshStandardMaterial({
      color: 0x4967e8,
      roughness: 0.45,
      metalness: 0.08,
    })
    const blueDark = new THREE.MeshStandardMaterial({
      color: 0x3148b8,
      roughness: 0.5,
      metalness: 0.1,
    })
    const gold = new THREE.MeshStandardMaterial({
      color: 0xf2c94c,
      roughness: 0.38,
      metalness: 0.14,
    })
    const white = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.33,
      metalness: 0.03,
    })
    const dark = new THREE.MeshStandardMaterial({
      color: 0x15223f,
      roughness: 0.5,
    })
    const glass = new THREE.MeshStandardMaterial({
      color: 0x8ee9ff,
      roughness: 0.25,
      metalness: 0.05,
      emissive: 0x12355a,
      emissiveIntensity: 0.28,
    })
    const screenGlow = new THREE.MeshStandardMaterial({
      color: 0x8ee9ff,
      roughness: 0.2,
      metalness: 0.08,
      emissive: 0x1a7fa3,
      emissiveIntensity: 0.55,
    })
    const trim = new THREE.MeshStandardMaterial({
      color: 0xd8e4ff,
      roughness: 0.36,
      metalness: 0.18,
    })

    const createTextMaterial = (text: string, background: string, color: string) => {
      const textureCanvas = document.createElement("canvas")
      textureCanvas.width = 512
      textureCanvas.height = 256
      const context = textureCanvas.getContext("2d")
      if (context) {
        context.fillStyle = background
        context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)
        context.fillStyle = color
        context.font = "bold 86px Arial"
        context.textAlign = "center"
        context.textBaseline = "middle"
        context.fillText(text, textureCanvas.width / 2, textureCanvas.height / 2)
      }
      const texture = new THREE.CanvasTexture(textureCanvas)
      texture.colorSpace = THREE.SRGBColorSpace
      return new THREE.MeshBasicMaterial({ map: texture })
    }

    const body = new THREE.Mesh(new THREE.SphereGeometry(1.55, 48, 32), blue)
    body.scale.set(1, 1.14, 0.82)
    body.position.y = -0.52
    group.add(body)

    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.92, 40, 24), white)
    belly.scale.set(1, 0.72, 0.18)
    belly.position.set(0, -0.65, 1.18)
    group.add(belly)

    const head = new THREE.Mesh(new THREE.SphereGeometry(1.18, 48, 32), blue)
    head.scale.set(1.06, 0.92, 0.9)
    head.position.y = 1.25
    group.add(head)

    const face = new THREE.Mesh(new THREE.SphereGeometry(0.86, 40, 24), glass)
    face.scale.set(1.08, 0.62, 0.18)
    face.position.set(0, 1.2, 0.94)
    group.add(face)

    const eyeGeometry = new THREE.SphereGeometry(0.13, 24, 16)
    const leftEye = new THREE.Mesh(eyeGeometry, dark)
    leftEye.position.set(-0.34, 1.27, 1.12)
    const rightEye = leftEye.clone()
    rightEye.position.x = 0.34
    group.add(leftEye, rightEye)

    const pupilGeometry = new THREE.SphereGeometry(0.045, 16, 10)
    const leftPupil = new THREE.Mesh(pupilGeometry, screenGlow)
    leftPupil.position.set(-0.3, 1.3, 1.23)
    const rightPupil = leftPupil.clone()
    rightPupil.position.x = 0.38
    group.add(leftPupil, rightPupil)

    const eyebrowGeometry = new THREE.BoxGeometry(0.34, 0.045, 0.04)
    const leftBrow = new THREE.Mesh(eyebrowGeometry, dark)
    leftBrow.position.set(-0.34, 1.49, 1.18)
    leftBrow.rotation.z = 0.12
    const rightBrow = leftBrow.clone()
    rightBrow.position.x = 0.34
    rightBrow.rotation.z = -0.12
    group.add(leftBrow, rightBrow)

    const cheekGeometry = new THREE.SphereGeometry(0.09, 18, 12)
    const cheekMaterial = new THREE.MeshStandardMaterial({
      color: 0xff9fc8,
      roughness: 0.45,
      emissive: 0x5c1733,
      emissiveIntensity: 0.18,
    })
    const leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial)
    leftCheek.scale.set(1.25, 0.6, 0.35)
    leftCheek.position.set(-0.58, 1.1, 1.14)
    const rightCheek = leftCheek.clone()
    rightCheek.position.x = 0.58
    group.add(leftCheek, rightCheek)

    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 12, 32, Math.PI), dark)
    smile.position.set(0, 1.05, 1.13)
    smile.rotation.set(0, 0, Math.PI)
    group.add(smile)

    const antennaStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.56, 16), blueDark)
    antennaStem.position.set(0, 2.34, 0)
    antennaStem.rotation.z = -0.18
    group.add(antennaStem)

    const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), gold)
    antennaTip.position.set(0.1, 2.67, 0)
    group.add(antennaTip)

    const earGeometry = new THREE.SphereGeometry(0.29, 24, 16)
    const leftEar = new THREE.Mesh(earGeometry, gold)
    leftEar.scale.set(0.74, 1, 0.62)
    leftEar.position.set(-1.12, 1.22, 0)
    const rightEar = leftEar.clone()
    rightEar.position.x = 1.12
    group.add(leftEar, rightEar)

    const headsetBand = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.035, 12, 64, Math.PI), trim)
    headsetBand.position.set(0, 1.34, -0.02)
    headsetBand.rotation.set(0, 0, Math.PI)
    group.add(headsetBand)

    const leftEarCore = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12), screenGlow)
    leftEarCore.scale.set(0.6, 1, 0.4)
    leftEarCore.position.set(-1.22, 1.2, 0.2)
    const rightEarCore = leftEarCore.clone()
    rightEarCore.position.x = 1.22
    group.add(leftEarCore, rightEarCore)

    const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 12, 48), trim)
    chestRing.position.set(0, -0.38, 1.35)
    chestRing.scale.set(1, 0.78, 0.35)
    group.add(chestRing)

    const chestBadge = new THREE.Mesh(
      new THREE.CircleGeometry(0.32, 40),
      createTextMaterial("A²", "#f2c94c", "#24346f"),
    )
    chestBadge.position.set(0, -0.38, 1.39)
    group.add(chestBadge)

    const buttonGeometry = new THREE.SphereGeometry(0.055, 16, 10)
    ;[-0.22, 0, 0.22].forEach((x, index) => {
      const button = new THREE.Mesh(buttonGeometry, index === 1 ? gold : screenGlow)
      button.position.set(x, -0.93, 1.34)
      group.add(button)
    })

    const backpack = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.45, 0.4), blueDark)
    backpack.position.set(0, -0.52, -0.72)
    backpack.rotation.x = -0.08
    group.add(backpack)

    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.08), trim)
    leftWing.position.set(-0.98, -0.55, -0.62)
    leftWing.rotation.z = -0.22
    const rightWing = leftWing.clone()
    rightWing.position.x = 0.98
    rightWing.rotation.z = 0.22
    group.add(leftWing, rightWing)

    const armGeometry = new THREE.CapsuleGeometry(0.18, 0.9, 8, 18)
    const leftArm = new THREE.Mesh(armGeometry, blueDark)
    leftArm.position.set(-1.45, -0.25, 0.18)
    leftArm.rotation.z = -0.68
    const rightArm = new THREE.Mesh(armGeometry, blueDark)
    rightArm.position.set(1.42, -0.05, 0.18)
    rightArm.rotation.z = -1.05
    group.add(leftArm, rightArm)

    const handGeometry = new THREE.SphereGeometry(0.24, 24, 16)
    const leftHand = new THREE.Mesh(handGeometry, gold)
    leftHand.position.set(-1.88, -0.72, 0.22)
    const rightHand = new THREE.Mesh(handGeometry, gold)
    rightHand.position.set(1.92, 0.42, 0.22)
    group.add(leftHand, rightHand)

    const tablet = new THREE.Group()
    const tabletBody = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.56, 0.08), dark)
    const tabletScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.4),
      createTextMaterial("XP+", "#8ee9ff", "#15223f"),
    )
    tabletScreen.position.z = 0.045
    tablet.add(tabletBody, tabletScreen)
    tablet.position.set(1.95, -0.02, 0.58)
    tablet.rotation.set(0.2, -0.35, -0.12)
    group.add(tablet)

    const footGeometry = new THREE.SphereGeometry(0.34, 28, 16)
    const leftFoot = new THREE.Mesh(footGeometry, blueDark)
    leftFoot.scale.set(1.25, 0.5, 0.8)
    leftFoot.position.set(-0.58, -1.88, 0.18)
    const rightFoot = leftFoot.clone()
    rightFoot.position.x = 0.58
    group.add(leftFoot, rightFoot)

    const starShape = new THREE.Shape()
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? 0.22 : 0.1
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      if (i === 0) starShape.moveTo(x, y)
      else starShape.lineTo(x, y)
    }
    starShape.closePath()
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape, { depth: 0.05, bevelEnabled: false }), gold)
    star.position.set(-0.15, -0.63, 1.32)
    star.rotation.z = 0.22
    group.add(star)

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.15, 48),
      new THREE.MeshBasicMaterial({ color: 0x4967e8, transparent: true, opacity: 0.08 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -2.05
    scene.add(floor)

    const floaters: THREE.Mesh[] = []
    const floaterMaterial = new THREE.MeshStandardMaterial({
      color: 0xf2c94c,
      roughness: 0.4,
      metalness: 0.12,
      transparent: true,
      opacity: 0.9,
    })
    const floaterData = [
      { x: -2.15, y: 1.55, z: 0.2, s: 0.16 },
      { x: 2.18, y: 1.72, z: -0.12, s: 0.12 },
      { x: -1.9, y: -0.75, z: 0.36, s: 0.11 },
    ]
    floaterData.forEach((item) => {
      const floater = new THREE.Mesh(new THREE.OctahedronGeometry(item.s), floaterMaterial)
      floater.position.set(item.x, item.y, item.z)
      scene.add(floater)
      floaters.push(floater)
    })

    const clock = new THREE.Clock()
    let animationFrame = 0

    const resize = () => {
      const parent = canvas.parentElement
      const width = parent?.clientWidth || 520
      const height = parent?.clientHeight || 520
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const animate = () => {
      const t = clock.getElapsedTime()
      group.position.y = Math.sin(t * 1.6) * 0.08
      group.rotation.y = Math.sin(t * 0.55) * 0.22
      rightArm.rotation.z = -1.02 + Math.sin(t * 3.1) * 0.28
      rightHand.position.y = 0.42 + Math.sin(t * 3.1) * 0.16
      tablet.rotation.z = -0.12 + Math.sin(t * 2.2) * 0.05
      antennaTip.scale.setScalar(1 + Math.sin(t * 4.2) * 0.08)
      const blink = Math.sin(t * 2.4) > 0.96 ? 0.15 : 1
      leftEye.scale.y = blink
      rightEye.scale.y = blink
      leftPupil.scale.y = blink
      rightPupil.scale.y = blink
      star.rotation.z += 0.018
      floaters.forEach((floater, index) => {
        floater.rotation.x += 0.01 + index * 0.003
        floater.rotation.y += 0.014 + index * 0.004
        floater.position.y += Math.sin(t * 1.2 + index) * 0.0008
      })
      renderer.render(scene, camera)
      animationFrame = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener("resize", resize)
    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", resize)
      renderer.dispose()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
    }
  }, [])

  return (
    <div className="relative aspect-square w-full min-h-[320px] overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-primary/5">
      <canvas ref={canvasRef} className="h-full w-full" aria-label="A²ID 3D mascot" />
      <div className="pointer-events-none absolute left-5 top-5 rounded-full bg-background/85 px-3 py-1 text-xs font-bold text-primary shadow-sm backdrop-blur">
        AIDI Mentor
      </div>
      <div className="pointer-events-none absolute bottom-5 right-5 rounded-2xl border border-gold/40 bg-gold px-4 py-2 font-heading text-sm font-extrabold text-gold-foreground shadow-lg">
        Level Up!
      </div>
    </div>
  )
}
