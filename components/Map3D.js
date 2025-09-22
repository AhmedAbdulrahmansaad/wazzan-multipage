import { useEffect, useRef } from 'react'

export default function Map3D(){
  const canvasRef = useRef(null)
  useEffect(()=>{
    let mounted = true;
    (async()=>{
      const THREE = await import('three')
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(55, 2, 0.1, 1000)
      const renderer = new THREE.WebGLRenderer({ antialias:true, canvas: canvasRef.current })
      renderer.setSize(720, 360)
      scene.background = new THREE.Color(0x0b0b10)

      const light = new THREE.DirectionalLight(0xffffff, 1)
      light.position.set(2,3,4); scene.add(light)

      const grid = new THREE.GridHelper(50, 20, 0x404040, 0x202020)
      scene.add(grid)

      const boxMat = new THREE.MeshStandardMaterial({ color: 0x7646d8 })
      [[-10,-6],[0,-6],[10,-6],[-5,3],[6,3]].forEach(([x,z])=>{
        const m = new THREE.Mesh(new THREE.BoxGeometry(3.6,1.6,2.2), boxMat)
        m.position.set(x,0.8,z); scene.add(m)
      })

      const wb = new THREE.Mesh(new THREE.BoxGeometry(3,0.2,2), new THREE.MeshStandardMaterial({ color: 0x6b7280 }))
      wb.position.set(14,0.1,6); scene.add(wb)

      const truck = new THREE.Mesh(new THREE.BoxGeometry(1.6,0.8,0.9), new THREE.MeshStandardMaterial({ color: 0xef4444 }))
      truck.position.set(-15,0.45,8); scene.add(truck)

      camera.position.set(8,10,16); camera.lookAt(0,0,0)

      let t = 0
      const animate = ()=>{
        if (!mounted) return
        t += 0.01
        const L=40, W=12, P=2*(L+W)
        const d=((t*6)%P)
        let x,z
        if (d<L){ x=-20+d; z=8; }
        else if (d<L+W){ x=20; z=8-(d-L); }
        else if (d<2*L+W){ x=20-(d-(L+W)); z=-4; }
        else { x=-20; z=-4+(d-(2*L+W)); }
        truck.position.set(x,0.45,z)
        renderer.render(scene, camera)
        requestAnimationFrame(animate)
      }
      animate()
      return ()=>{ mounted=false }
    })()
  },[])

  return <canvas ref={canvasRef} className="rounded-2xl border border-white/10" />
}
