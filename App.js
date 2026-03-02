import { StatusBar } from 'expo-status-bar';
import { Button, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles/styles';
import { Image, ScrollView, FlatList } from 'react-native';
import Card from './components/Card';
import Botao from './components/BotaoPisca';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.bannerGroup}>
        <Image source={require('./assets/img/background.jpg')} style={styles.banner}/>
        <Text style={styles.txtbanner}>Lari's Wedding</Text>
      </View>
      

      {/* <View style={styles.grid}>

      <Image source={require('./assets/img/background.jpg')} style={styles.img}/>

      </View> */}

    <View style={styles.info}>
      <Text style={styles.titulo}> Chegou o grande dia!!</Text>
      <Text  style={styles.txtitem}> O dia mais esperado da vida de todos finalmente chegou!O dia que Larissa desencalhou.</Text>
      <Text  style={styles.txtitem}> No dia 20 de Maio de 2026, Larissa unirá sua vida em matrimônio, e seria uma honra contar com a sua presença para testemunhar esse dia tão significativo</Text>

      <TouchableOpacity style={styles.botaoPisca}>
      <Text style={{color: 'white'}} >
            Save the date
          </Text>
      </TouchableOpacity>
        <Botao />
    </View>

      <Text style={styles.titulo}> Convidados </Text>

      <View style={{height:100}} >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>

        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />

        </ScrollView>
      </View>
      <Text style={styles.titulo}> Presentes </Text>
      <View style={{height:200}}>
        <FlatList
        
        data={[
          {id:'1',img:require('./assets/img/toalha.webp'),name:'Conjunto de Toalhas de Banho',desc:'Toalhas felpudas e absorventes,\n trazendo bem-estar ao dia a dia.'}, 
          {id:'2',img:require('./assets/img/panela.webp'), name:'Jogo de Panela Inox', desc:'Conjunto durável e elegante, ideal para preparar refeições especiais juntos.'},
          {id:'3',img:require('./assets/img/cafeteira.jpg'),name:'Cafeteira Eletrica',desc:'Para começar os dias com aroma e \n sabor de café fresco.' },
          {id:'4',img:require('./assets/img/show.gif'),name:'Show da Beyonce',desc:'A artista combina performance vocal impecável com coreografias intensas, cenários futuristas e figurinos deslumbrantes.' }
        ]}

          keyExtractor={item=>item.id}
          renderItem={({item})=><View style={styles.item}>
            <Image source={item.img} style={styles.imgFlat}/>
            <View style={styles.itemDesc}>
            <Text style={styles.txtname}>{item.name}</Text>
            <Text style={styles.txtdesc }>{item.desc}</Text>

            </View>
            
          </View>
        }
        />


      </View>


      <TouchableOpacity style={styles.botao}>
      <Text style={{color: 'white'}} >
            Saiba Mais
          </Text>
      </TouchableOpacity>
      <StatusBar style="auto"></StatusBar>
    </View>
  );
}
