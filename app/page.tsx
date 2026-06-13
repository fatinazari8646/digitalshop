
export default function Home() {
  console.log("test");

  const renderName = (name2 : any) => {
    const name ="Ali" ;
    return (<span>{name}</span>)
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div>my first page</div>
      {renderName("fati")}
     
    </div>
  );
}



    
