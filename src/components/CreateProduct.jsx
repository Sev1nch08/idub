import { useEffect, useState } from "react"
import './CreateProduct.css'

function CreateProduct() {
  const[data, setData] = useState([])
  const[fromData, setFromData] = useState({name: '',stock:'', price:'', category:''})

  console.log(fromData)

  function getData() {
    fetch('http://192.168.100.5:5000/api/products')
    .then((res)=>{return res.json()})
    .then(data =>setData(data))
  }

  useEffect(()=>{
    getData()
  },[])

  function addProduct(e){
  e.preventDefault()
if(fromData.category === ''){
  alert('Kategoriyani tanlang')
}else{
  fetch('http://192.168.100.5:5000/api/add-product',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify(fromData)
  })
  .then(()=>{setFromData({name:'', stock: '', price:''}), getData(), alert('Malumot qo`shildi')})
}
  }
  return (
    <div>
      <form onSubmit={(e)=>{addProduct(e)}}>
    <input  type="text" placeholder='Nomi' value={fromData.name} onChange={(e)=>{setFromData({...fromData, name: e.target.value})}} />
    <input type="number" placeholder='Soni' value={fromData.stock} onChange={(e)=>{setFromData({...fromData, stock: e.target.value})}} />
    <input type="number" placeholder='Narxi' value={fromData.price} onChange={(e)=>{setFromData({...fromData, price: e.target.value})}} />
<div>
   <select name="" value={fromData.categoriya} onChange={(e)=>{setFromData({...fromData,category: e.target.value})}} >
   <h1>Categoriya</h1>
    <option value="">Kategoriya tanlang</option>
    <option value="Ichimlik">ichimlik</option>
    <option value="Meva">meva</option>
    <option value="Sabzavot">sabzavot</option>
    <option value="Oziq-ovqat">Oziq-ovqat</option>
   </select>
</div>
        <button className='btn btn-warning'>Product Qo'shish</button>
      </form>
    </div>
  )
}
export default CreateProduct
    
