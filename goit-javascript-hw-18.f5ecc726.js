let t=async()=>{let t=await fetch("http://localhost:5000/students");if(!t.ok)throw Error(`Помилка при отриманні усіх студентів: ${t.statusText}`);return await t.json()},e=async t=>{let e=`http://localhost:5000/students/${t}`,a=await fetch(e,{method:"DELETE"});if(!a.ok)throw Error(`Error: ${a.statusText}`);return await a.json()},a=async t=>{let e=await fetch("http://localhost:5000/students",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!e.ok)throw Error(`Error: ${e.statusText}`);return await e.json()},r=async(t,e)=>{let a=`http://localhost:5000/students/${t}`,r=await fetch(a,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!r.ok)throw Error(`Error: ${r.statusText}`);return await r.json()},o=document.querySelector("[data-tbody]"),n=document.querySelector("#get-students-btn"),s=document.querySelector("#add-student-form"),d=async()=>{try{o.innerHTML=(await t()).map(t=>`
        <tr data-id="${t.id}">
          <td>${t.id}</td>
          <td>${t.name}</td>
          <td>Вік: ${t.age}</td>
          <td>Курс: ${t.course}</td>
          <td>Навички: ${t.skills}</td>
          <td>Email: ${t.email}</td>
          <td>Статус: ${t.isEnrolled?"Записаний":"Не записаний"}</td>
          <td>
            <button data-action="delete">Видалити</button>
            <button data-action="edit">Редагувати</button>
          </td>
        </tr>
      `).join("")}catch(t){console.log(t)}};d(),n.addEventListener("click",d),s.addEventListener("submit",async(t,e)=>{t.preventDefault();let r={name:e.name,age:e.age,course:e.course,skills:e.skills,email:e.email,isEnrolled:e.isEnrolled};try{await a(r),s.reset(),d()}catch(t){console.error("Помилка при додаванні студента:",t)}}),o.addEventListener("click",async t=>{let a=t.target,o=a.closest("[data-id]");if(!o)return;let n=o.dataset.id;if("delete"===a.dataset.action)try{await e(n),o.remove()}catch(t){console.error("Помилка при видаленні:",t)}if("edit"===a.dataset.action){let t=prompt("Введіть нове ім'я студента:");if(!t)return;try{await r(n,{name:t}),d()}catch(t){console.error("Помилка при оновленні:",t)}}});
//# sourceMappingURL=goit-javascript-hw-18.f5ecc726.js.map
