const calculatorDisplay=document.getElementById('calculatorDisplay');
    let calcCurrent='0',calcStored=null,calcOperator=null,calcReset=false,calcLastExpression='';
    const calcOpSymbol={'+':'+','-':'−','*':'×','/':'÷'};
    let calcHistory=[];
    function renderCalcHistory(){const el=document.getElementById('calcHistory');el.replaceChildren();if(!calcHistory.length){const li=document.createElement('li');li.textContent='История пуста';el.append(li);}else calcHistory.forEach(entry=>{const li=document.createElement('li');li.textContent=entry;el.append(li);});}
    document.getElementById('clearCalcHistory').onclick=()=>{calcHistory=[];renderCalcHistory();};renderCalcHistory();
    function renderCalculator(){calculatorDisplay.textContent=calcCurrent.replace('.',',');document.getElementById('calcExpression').textContent=calcOperator&&calcStored!==null?String(calcStored).replace('.',',')+' '+calcOpSymbol[calcOperator]+(calcReset?'':' '+calcCurrent.replace('.',',')):calcLastExpression;}
    function calculate(a,b,op){if(op==='+')return a+b;if(op==='-')return a-b;if(op==='*')return a*b;if(op==='/')return b===0?NaN:a/b;return b;}
    document.querySelectorAll('[data-calc]').forEach(key=>key.addEventListener('click',()=>{
      const action=key.dataset.calc;
      if(action==='clear'){calcLastExpression='';calcCurrent='0';calcStored=null;calcOperator=null;calcReset=false;}
      else if(action==='sign'){if(Number(calcCurrent)!==0)calcCurrent=String(-Number(calcCurrent));}
      else if(action==='percent'){calcCurrent=String(Number(calcCurrent)/100);}
      else if(['+','-','*','/'].includes(action)){
        const value=Number(calcCurrent);
        if(calcOperator&&calcStored!==null&&!calcReset){const result=calculate(calcStored,value,calcOperator);calcCurrent=Number.isFinite(result)?String(Number(result.toPrecision(12))):'Ошибка';}
        calcStored=Number(calcCurrent);calcOperator=action;calcReset=true;
      }else if(action==='='){
        if(calcOperator&&calcStored!==null){calcLastExpression=String(calcStored).replace('.',',')+' '+calcOpSymbol[calcOperator]+' '+calcCurrent.replace('.',',')+' =';const result=calculate(calcStored,Number(calcCurrent),calcOperator);calcCurrent=Number.isFinite(result)?String(Number(result.toPrecision(12))):'Ошибка';calcHistory.unshift(calcLastExpression+' '+calcCurrent.replace('.',','));calcHistory=calcHistory.slice(0,20);renderCalcHistory();calcStored=null;calcOperator=null;calcReset=true;}
      }else if(action==='.'){
        if(calcReset){calcCurrent='0';calcReset=false;}
        if(!calcCurrent.includes('.'))calcCurrent+='.';
      }else if(/^\d$/.test(action)){
        if(calcCurrent==='Ошибка'||calcReset){calcLastExpression='';calcCurrent=action;calcReset=false;}
        else calcCurrent=calcCurrent==='0'?action:calcCurrent+action;
        if(calcCurrent.length>14)calcCurrent=calcCurrent.slice(0,14);
      }
      renderCalculator();
    }));
    // Управление калькулятором с физической клавиатуры.
    document.addEventListener('keydown',event=>{
      if(!gameVisible('calculator')||event.target.matches('input,textarea,select,[contenteditable="true"]'))return;
      const keyMap={Enter:'=', '=':'=', Escape:'clear',Backspace:'clear',',':'.'};
      const action=keyMap[event.key]||event.key;
      if(/^\d$/.test(action)||['+','-','*','/','.','=','clear'].includes(action)){
        const button=document.querySelector('[data-calc="'+action+'"]');
        if(button){event.preventDefault();button.click();}
      }
    });
