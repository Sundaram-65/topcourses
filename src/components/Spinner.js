import './Spinner.css'
function Spinner(){
    return (
        <div className="flex flex-col justify-center items-center space-y-2">
            <div className="spinner"></div>
            <p className='text-slate-800 text-lg font-semibold'>Loading....</p>
        </div>
    )
}
export default Spinner