import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function OceanBackground() {
  const mountRef = useRef(null)

  useEffect(() => {
    const W = window.innerWidth
    const H = window.innerHeight

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050d1a, 0.018)
    scene.background = new THREE.Color(0x050d1a)

    const camera = new THREE.PerspectiveCamera(65, W / H, 0.1, 500)
    camera.position.set(0, 9, 24)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mountRef.current.appendChild(renderer.domElement)

    // Lights
    scene.add(new THREE.AmbientLight(0x0d2040, 3))
    const moonLight = new THREE.DirectionalLight(0x6688cc, 2)
    moonLight.position.set(-20, 40, -30)
    moonLight.castShadow = true
    scene.add(moonLight)

    const warmFill = new THREE.PointLight(0xd4a648, 0.3, 80)
    warmFill.position.set(10, 5, 5)
    scene.add(warmFill)

    // Moon
    const moonGeo = new THREE.SphereGeometry(3.5, 32, 32)
    const moonMat = new THREE.MeshBasicMaterial({ color: 0xeeeedd })
    const moon = new THREE.Mesh(moonGeo, moonMat)
    moon.position.set(-50, 60, -100)
    scene.add(moon)

    // Moon halo
    const haloGeo = new THREE.SphereGeometry(7, 16, 16)
    const haloMat = new THREE.MeshBasicMaterial({ color: 0x4466aa, transparent: true, opacity: 0.06, side: THREE.BackSide })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    halo.position.copy(moon.position)
    scene.add(halo)

    // Stars
    const starCount = 3500
    const starPos = new Float32Array(starCount * 3)
    const starSizes = new Float32Array(starCount)
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 500
      starPos[i * 3 + 1] = Math.random() * 200 + 15
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 500
      starSizes[i] = Math.random() * 0.4 + 0.05
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.25, sizeAttenuation: true, transparent: true, opacity: 0.9 })
    scene.add(new THREE.Points(starGeo, starMat))

    // Ocean plane
    const oceanGeo = new THREE.PlaneGeometry(260, 260, 90, 90)
    const oceanMat = new THREE.MeshPhongMaterial({
      color: 0x0a2540,
      shininess: 180,
      specular: new THREE.Color(0x3366aa),
      side: THREE.DoubleSide,
    })
    const ocean = new THREE.Mesh(oceanGeo, oceanMat)
    ocean.rotation.x = -Math.PI / 2
    ocean.receiveShadow = true
    scene.add(ocean)
    const origPos = ocean.geometry.attributes.position.array.slice()

    // Moon reflection shimmer
    const reflCount = 600
    const reflPos = new Float32Array(reflCount * 3)
    for (let i = 0; i < reflCount; i++) {
      reflPos[i * 3] = (Math.random() - 0.7) * 60 - 20
      reflPos[i * 3 + 1] = 0.2
      reflPos[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    const reflGeo = new THREE.BufferGeometry()
    reflGeo.setAttribute('position', new THREE.BufferAttribute(reflPos, 3))
    const reflMat = new THREE.PointsMaterial({ color: 0x99bbff, size: 0.18, transparent: true, opacity: 0.5 })
    const reflection = new THREE.Points(reflGeo, reflMat)
    scene.add(reflection)

    // Sea spray / fireflies
    const sprayCount = 300
    const sprayPos = new Float32Array(sprayCount * 3)
    const sprayVel = new Float32Array(sprayCount * 3)
    for (let i = 0; i < sprayCount; i++) {
      sprayPos[i * 3] = (Math.random() - 0.5) * 60
      sprayPos[i * 3 + 1] = Math.random() * 8 + 0.5
      sprayPos[i * 3 + 2] = (Math.random() - 0.5) * 60
      sprayVel[i * 3] = (Math.random() - 0.5) * 0.02
      sprayVel[i * 3 + 1] = Math.random() * 0.015 + 0.005
      sprayVel[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    }
    const sprayGeo = new THREE.BufferGeometry()
    sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3))
    const sprayMat = new THREE.PointsMaterial({ color: 0xaaddff, size: 0.07, transparent: true, opacity: 0.4 })
    const spray = new THREE.Points(sprayGeo, sprayMat)
    scene.add(spray)

    // Ship hull
    const hullGeo = new THREE.BoxGeometry(4.5, 1.8, 12)
    const shipMat = new THREE.MeshPhongMaterial({ color: 0x0d0d0d, shininess: 20 })
    const hull = new THREE.Mesh(hullGeo, shipMat)
    hull.castShadow = true
    scene.add(hull)

    // Bow (pointed front)
    const bowGeo = new THREE.ConeGeometry(2.2, 3, 4)
    const bow = new THREE.Mesh(bowGeo, shipMat)
    bow.rotation.z = Math.PI / 2
    bow.position.set(0, 0, -7)
    hull.add(bow)

    // Mast
    const mastGeo = new THREE.CylinderGeometry(0.07, 0.1, 13, 8)
    const mast = new THREE.Mesh(mastGeo, shipMat)
    scene.add(mast)

    // Sail
    const sailGeo = new THREE.PlaneGeometry(3.5, 6)
    const sailMat = new THREE.MeshPhongMaterial({ color: 0x7a6040, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    const sail = new THREE.Mesh(sailGeo, sailMat)
    scene.add(sail)

    // Cross spar
    const sparGeo = new THREE.CylinderGeometry(0.04, 0.04, 4, 6)
    sparGeo.rotateZ(Math.PI / 2)
    const spar = new THREE.Mesh(sparGeo, shipMat)
    scene.add(spar)

    const SHIP_X = -18, SHIP_Z = -12

    function updateShip(waveH, time) {
      hull.position.set(SHIP_X, waveH + 1.2, SHIP_Z)
      hull.rotation.z = Math.sin(time * 0.7) * 0.06
      hull.rotation.x = Math.sin(time * 0.5) * 0.04

      mast.position.set(SHIP_X, waveH + 7.7, SHIP_Z)
      mast.rotation.z = hull.rotation.z
      mast.rotation.x = hull.rotation.x

      sail.position.set(SHIP_X, waveH + 10.5, SHIP_Z)
      sail.rotation.z = hull.rotation.z
      sail.rotation.x = hull.rotation.x

      spar.position.set(SHIP_X, waveH + 13, SHIP_Z)
      spar.rotation.z = hull.rotation.z
      spar.rotation.x = hull.rotation.x
    }

    let time = 0
    let animId

    function animate() {
      animId = requestAnimationFrame(animate)
      time += 0.007

      // Animate waves
      const pos = ocean.geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const x = origPos[i * 3]
        const y = origPos[i * 3 + 1]
        pos.setZ(i,
          Math.sin(x * 0.25 + time) * 1.1 +
          Math.sin(y * 0.18 + time * 1.2) * 0.8 +
          Math.sin((x + y) * 0.12 + time * 0.9) * 0.5 +
          Math.sin(x * 0.5 - time * 1.5) * 0.25
        )
      }
      pos.needsUpdate = true
      ocean.geometry.computeVertexNormals()

      // Animate spray
      const sp = spray.geometry.attributes.position
      for (let i = 0; i < sprayCount; i++) {
        sp.setX(i, sp.getX(i) + sprayVel[i * 3])
        sp.setY(i, sp.getY(i) + sprayVel[i * 3 + 1])
        sp.setZ(i, sp.getZ(i) + sprayVel[i * 3 + 2])
        if (sp.getY(i) > 12 || Math.abs(sp.getX(i)) > 35) {
          sp.setX(i, (Math.random() - 0.5) * 60)
          sp.setY(i, 0.3)
          sp.setZ(i, (Math.random() - 0.5) * 60)
        }
      }
      sp.needsUpdate = true

      // Ship
      const shipWave =
        Math.sin(SHIP_X * 0.25 + time) * 1.1 +
        Math.sin(SHIP_Z * 0.18 + time * 1.2) * 0.8
      updateShip(shipWave, time)

      // Reflection shimmer
      reflection.material.opacity = 0.35 + Math.sin(time * 2.5) * 0.15

      // Moon gentle pulse
      moon.material.color.setRGB(
        0.93 + Math.sin(time * 0.3) * 0.03,
        0.93 + Math.sin(time * 0.3) * 0.03,
        0.87
      )

      // Slow camera drift
      camera.position.x = Math.sin(time * 0.08) * 1.5
      camera.position.y = 9 + Math.sin(time * 0.11) * 0.4
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="ocean-bg" />
}
