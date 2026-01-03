const sb = supabase.createClient(
  "https://mefzopeenhfdqfatbjaq.supabase.co",
  "sb_publishable_LU94dUJoW2jwZJ9WIdfsMw_lEnMQobx"
);

async function register(){
  const { error } = await sb.auth.signUp({
    email: email.value,
    password: password.value
  });
  if(error) alert(error.message);
  else alert("Зареєстровано");
}

async function login(){
  const { error } = await sb.auth.signInWithPassword({
    email: email.value,
    password: password.value
  });
  if(error) alert("Невірні дані");
  else location.href="services.html";
}

async function loadUser(){
  const { data:{user} } = await sb.auth.getUser();
  if(!user) return;

  const { data: bank } = await sb.from("bank")
    .select("balance,is_vip_user,is_admin")
    .eq("user_id", user.id)
    .single();

  if(typeof balance!=='undefined') balance.innerText = Number(bank.balance).toFixed(2);

  if(typeof roleBadge!=='undefined'){
    if(bank.is_admin) roleBadge.innerHTML='<span class="badge admin">ADMIN</span>';
    else if(bank.is_vip_user) roleBadge.innerHTML='<span class="badge vip">VIP</span>';
  }
}

function calcSum(){
  if(typeof sum!=='undefined') sum.innerText=(Number(qty.value||1)*0.3).toFixed(2);
}

function payLis(){
  calcSum();
  window.open("https://www.privat24.ua/send/ijak6","_blank");
}

async function buy(price){
  const { data:{user} } = await sb.auth.getUser();
  const { data:bank } = await sb.from("bank").select("balance").eq("user_id",user.id).single();
  if(bank.balance<price){alert("Недостатньо коштів");return;}
  await sb.from("bank").update({balance:bank.balance-price}).eq("user_id",user.id);
  loadUser();
}

async function logout(){
  await sb.auth.signOut();
  location.href="index.html";
}

loadUser();
