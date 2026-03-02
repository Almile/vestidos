import { StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      width: '100%',
    },

    banner:{
      backgroundColor: '#BF4646',
      width: '100%',
      height: 180,
      alignItems: 'center',
      justifyContent: 'center',
      position:"relative"
    },

    bannerGroup:{
        justifyContent: "center",
      alignItems:"center"
    },

    txtbanner:{
      color: '#BF4646',
      fontSize:30,
      position: 'absolute',
    },

    img:{
      // marginTop: 30,
      width: '50%',
      height: 200,
    },
    imgFlat:{
      // marginTop: 30,
      width: '50%',
      height: 200,
    },

    grid:{
      flexDirection: 'row',
      justifyContent: 'space-between'
    },

    item:{
        backgroundColor: '#ffffffff',
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-around',
        width:'100%'
    },

    itemDesc:{
width:'100%',
    },
    txtitem:{
    color:'#333',
      fontWeight: 'bold',
    },
    botao:{
      backgroundColor: '#BF4646',
      height: 40,
      padding: 20,
      margin: 10,
      borderRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
    },

    info:{
        margin: 20,
    display: 'flex',
    alignItems:'flex-start',
    justifyContent: 'space-between',
    flexDirection: 'column',
    },
    titulo:{
        fontSize:24,
        color:'#BF4646',
        margin: 10
    },
    txtname:{
      color:'#BF4646',
      fontWeight:'bold'
    },
    imgFlat: {
      width:80,
      height:80,
      marginRight:10
    },
    txtDesc:{
      width: '50%',
      flexWrap: 'wrap'
    }

  });

