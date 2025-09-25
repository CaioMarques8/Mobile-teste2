import { StatusBar } from 'expo-status-bar';
import { use, useState } from 'react';
import { Button, FlatList, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';


const DATA = [
  {id: 0, title: 'Mouse'},
  {id: 1, title: 'Teclado'},
  {id: 2, title: 'CPU'},
  {id: 3, title: 'Memoria'},
  {id: 4, title: 'SSD'},
]

function Item(props){
    return(
      <View style={{margin: 10, padding:10, backgroundColor:"#AFD"}}>
        <Text>{props.title}</Text>
      </View>
    )
  }

export default function App() {

  return (
    <View style={styles.container}>
      
      <Text>Hello!</Text>
      <Input/>
      <Botao title='Click aqui'/>

      {/* <ScrollView style={{margin: 16,padding:10,}}>
        <Text style={{fontSize: 28}} >"Bem-vindo ao nosso aplicativo! Explore recursos incríveis e aproveite a melhor experiência mobile."</Text>
        <Text style={{fontSize: 28}}>"Digite seu nome de usuário ou e-mail para continuar."</Text>
        <Text style={{fontSize: 28}}>"Parabéns 🎉 Sua operação foi concluída com sucesso!"</Text>
        <Text style={{fontSize: 28}}>"Algo deu errado. Verifique sua conexão com a internet e tente novamente."</Text>
        
      </ScrollView> */}
      <FlatList 
        data={DATA}
        renderItem={(it) => <Item title={it.item.title}/>}
        keyExtractor={it => it.id}
      >
        
      </FlatList>
    </View>
  );
}

function Input(){

  const [text,setText] = useState('');

  return(
    <View>
      <TextInput placeholder='Digite seu nome' value={text} onChangeText={(text) => setText(text)}/>
    </View>  
  )
}

function clicar(){
  alert('Esse usuário já existe!!')
}

function Botao(props){

  const [ligado,setLigado] = useState(false)

  return (
    <View>
      <Button onPress={clicar} title={props.title}>click</Button>
      <Switch value={ligado} onValueChange={()=> setLigado(!ligado) }/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
});
